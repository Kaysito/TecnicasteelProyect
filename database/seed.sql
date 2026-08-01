con eUSE s10345_tecnicasteel;

-- Usuario administrador por defecto (password: admin123)
INSERT INTO usuarios (nombre, email, password_hash, rol) VALUES
('Admin Tecnicasteel', 'admin@tecnicasteel.com', '$2a$10$kG3VkU8L1C5zakGveMioZOm5yQ/OkOv.XFZZUOxQRuR8qfu1QzO3y', 'administrador');

-- Categorías
INSERT INTO categorias (nombre, descripcion, plazo_devolucion) VALUES
('Herramientas Manuales', 'Pinzas, martillos, desarmadores, llaves', 1),
('Herramientas Eléctricas', 'Taladros, pulidores, esmeriles', 1),
('Herramientas de Medición', 'Calibradores, micrómetros, flexómetros', 1),
('Equipos de Soldadura', 'Máquinas de soldar, electrodos', 1),
('Consumibles', 'Discos de corte, brocas, lijas', 1);

-- Empleados de ejemplo
INSERT INTO empleados (nombre, area) VALUES
('Juan Pérez', 'Taller'),
('Ricardo Silva', 'Campo'),
('Carlos Mendoza', 'Campo'),
('Ana Beltrán', 'Taller'),
('Luis Hernández', 'Almacén'),
('María García', 'Campo');

-- Herramientas de ejemplo
INSERT INTO herramientas (nombre, descripcion, id_categoria, cantidad_total, cantidad_disponible, ubicacion) VALUES
('Taladro Percutor Milwaukee M18', 'Taladro percutor inalámbrico 18V', 2, 3, 3, 'Pasillo B - 04'),
('Llave Dinamométrica Digital', 'Llave de torque digital 1/2"', 3, 2, 2, 'Pasillo A - 02'),
('Multímetro Industrial Fluke', 'Multímetro digital true RMS', 3, 2, 2, 'Pasillo A - 01'),
('Esmeril Angular Makita', 'Esmeril angular 4 1/2" 750W', 2, 4, 4, 'Pasillo B - 03'),
('Máquina de Soldar 500A', 'Máquina de soldadura MIG/TIG 500A', 4, 1, 1, 'Pasillo C - 01'),
('Martillo de Uña 16oz', 'Martillo de uña con mango de acero', 1, 10, 10, 'Pasillo A - 05'),
('Juego de Desarmadores', 'Juego 6 piezas punta plana y phillips', 1, 8, 8, 'Pasillo A - 05'),
('Pinza de Corte Diagonal', 'Pinza de corte diagonal 6"', 1, 6, 6, 'Pasillo A - 06');
