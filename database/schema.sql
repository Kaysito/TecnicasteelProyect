CREATE DATABASE IF NOT EXISTS s10345_tecnicasteel;
USE s10345_tecnicasteel;

CREATE TABLE usuarios (
  id_usuario INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  rol ENUM('administrador', 'encargado', 'gerente') NOT NULL DEFAULT 'encargado',
  activo TINYINT(1) NOT NULL DEFAULT 1,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categorias (
  id_categoria INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  descripcion TEXT,
  plazo_devolucion INT NOT NULL DEFAULT 1,
  activo TINYINT(1) NOT NULL DEFAULT 1
);

CREATE TABLE herramientas (
  id_herramienta INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(150) NOT NULL,
  descripcion TEXT,
  id_categoria INT NOT NULL,
  num_serie VARCHAR(100),
  cantidad_total INT NOT NULL DEFAULT 1,
  cantidad_disponible INT NOT NULL DEFAULT 1,
  ubicacion VARCHAR(100),
  estado ENUM('disponible', 'prestada', 'mantenimiento', 'baja') NOT NULL DEFAULT 'disponible',
  qr_code_url VARCHAR(255),
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (id_categoria) REFERENCES categorias(id_categoria)
);

CREATE TABLE empleados (
  id_empleado INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  area VARCHAR(100),
  telefono VARCHAR(20),
  email VARCHAR(150),
  activo TINYINT(1) NOT NULL DEFAULT 1,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE prestamos (
  id_prestamo INT AUTO_INCREMENT PRIMARY KEY,
  id_herramienta INT NOT NULL,
  id_empleado INT NOT NULL,
  id_usuario_registro INT NOT NULL,
  fecha_prestamo DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  fecha_devolucion_esperada DATETIME NOT NULL,
  fecha_devolucion_real DATETIME,
  estado ENUM('activo', 'devuelto', 'vencido') NOT NULL DEFAULT 'activo',
  notas TEXT,
  FOREIGN KEY (id_herramienta) REFERENCES herramientas(id_herramienta),
  FOREIGN KEY (id_empleado) REFERENCES empleados(id_empleado),
  FOREIGN KEY (id_usuario_registro) REFERENCES usuarios(id_usuario)
);

CREATE TABLE alertas (
  id_alerta INT AUTO_INCREMENT PRIMARY KEY,
  id_prestamo INT NOT NULL,
  tipo ENUM('vencido', 'proximo') NOT NULL DEFAULT 'vencido',
  mensaje VARCHAR(255) NOT NULL,
  leida TINYINT(1) NOT NULL DEFAULT 0,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (id_prestamo) REFERENCES prestamos(id_prestamo)
);

CREATE TABLE incidencias (
  id_incidencia INT AUTO_INCREMENT PRIMARY KEY,
  id_herramienta INT,
  titulo VARCHAR(150) NOT NULL,
  descripcion TEXT NOT NULL,
  tipo ENUM('rotura', 'perdida', 'calibracion', 'otro') NOT NULL DEFAULT 'otro',
  estado ENUM('reportado', 'en_revision', 'resuelto') NOT NULL DEFAULT 'reportado',
  reportado_por INT,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (id_herramienta) REFERENCES herramientas(id_herramienta),
  FOREIGN KEY (reportado_por) REFERENCES empleados(id_empleado)
);
