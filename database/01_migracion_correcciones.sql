-- ========================================
-- MIGRACIÓN: Correcciones Fase 3
-- Fecha: 2026-08-01
-- Proyecto: Tecnicasteel - Control de Herramientas
-- Nota: ejecutar ya conectado a la base destino (ej. defaultdb en Aiven).
-- Requiere MySQL 8.0.16+ (por el CHECK).
-- Precondición: haber creado las tablas base (schema.sql) en esa base.
-- ========================================

-- 1. Campos updated_at para auditoría (RN10)
ALTER TABLE herramientas
ADD COLUMN updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP AFTER created_at;

ALTER TABLE prestamos
ADD COLUMN updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP AFTER fecha_devolucion_real;

ALTER TABLE empleados
ADD COLUMN updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP AFTER created_at;

-- 2. Índices para rendimiento (RNF-03)
CREATE INDEX idx_prestamos_estado ON prestamos(estado);
CREATE INDEX idx_prestamos_fecha_devolucion ON prestamos(fecha_devolucion_esperada);
CREATE INDEX idx_herramientas_estado ON herramientas(estado);
CREATE INDEX idx_herramientas_categoria ON herramientas(id_categoria);

-- 3. Constraint de stock no negativo (RN01, RN03)
ALTER TABLE herramientas
ADD CONSTRAINT chk_stock_negativo
CHECK (cantidad_disponible >= 0);

-- 4. Hash bcrypt válido para el admin por defecto (password: admin123)
UPDATE usuarios
SET password_hash = '$2a$10$1TpoozckbAke6PvF8Xii5epQPyI1FhFKUnWOQW/4aZXawsEGky44q'
WHERE email = 'admin@tecnicasteel.com' AND rol = 'administrador';

-- 5. Categorías si no existen y actualización de plazos
INSERT INTO categorias (nombre, descripcion, plazo_devolucion)
SELECT datos.nombre, datos.descripcion, datos.plazo
FROM (
  SELECT 'Herramientas Manuales' AS nombre, 'Pinzas, martillos, destornilladores' AS descripcion, 7 AS plazo
  UNION ALL SELECT 'Herramientas Eléctricas', 'Pulidoras, taladros, sierras', 3
  UNION ALL SELECT 'Equipo de Seguridad', 'Cascos, guantes, lentes', 1
  UNION ALL SELECT 'Consumibles', 'Discos, brocas, lijas', 15
) datos
WHERE NOT EXISTS (SELECT 1 FROM categorias c WHERE c.nombre = datos.nombre);

UPDATE categorias SET plazo_devolucion = 7 WHERE nombre = 'Herramientas Manuales' AND plazo_devolucion <> 7;
UPDATE categorias SET plazo_devolucion = 3 WHERE nombre = 'Herramientas Eléctricas' AND plazo_devolucion <> 3;
UPDATE categorias SET plazo_devolucion = 1 WHERE nombre = 'Equipo de Seguridad' AND plazo_devolucion <> 1;
UPDATE categorias SET plazo_devolucion = 15 WHERE nombre = 'Consumibles' AND plazo_devolucion <> 15;

-- 6. Tabla de mantenimientos (faltante en Fase 2)
CREATE TABLE IF NOT EXISTS mantenimientos (
    id_mantenimiento INT PRIMARY KEY AUTO_INCREMENT,
    id_herramienta INT NOT NULL,
    tipo ENUM('preventivo', 'correctivo') NOT NULL,
    descripcion TEXT,
    fecha_programada DATE,
    fecha_realizacion DATETIME,
    costo DECIMAL(10,2) DEFAULT 0,
    responsable VARCHAR(100),
    estado ENUM('pendiente', 'completado', 'cancelado') DEFAULT 'pendiente',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_herramienta) REFERENCES herramientas(id_herramienta)
);

-- 7. Tabla de auditoría para trazabilidad (RN10)
CREATE TABLE IF NOT EXISTS auditoria (
    id_auditoria INT AUTO_INCREMENT PRIMARY KEY,
    id_usuario INT,
    accion ENUM('CREATE', 'UPDATE', 'DELETE', 'LOGIN') NOT NULL,
    tabla VARCHAR(50) NOT NULL,
    id_registro INT,
    detalles TEXT,
    fecha DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario)
);

-- 8. Vista para dashboard (US-003)
CREATE OR REPLACE VIEW v_dashboard_resumen AS
SELECT
    (SELECT COUNT(*) FROM herramientas WHERE estado = 'disponible') AS disponibles,
    (SELECT COUNT(*) FROM herramientas WHERE estado = 'prestada') AS prestadas,
    (SELECT COUNT(*) FROM herramientas WHERE estado = 'mantenimiento') AS mantenimiento,
    (SELECT COUNT(*) FROM prestamos WHERE estado = 'vencido') AS vencidas,
    (SELECT COUNT(*) FROM herramientas) AS total,
    (SELECT COUNT(*) FROM prestamos WHERE DATE(fecha_prestamo) = CURDATE()) AS prestamos_hoy;
