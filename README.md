# Sistema de Control de Herramientas para Tecnicasteel

Aplicación web para administrar el inventario, préstamo, devolución y mantenimiento de herramientas de Tecnicasteel. El sistema centraliza la trazabilidad de movimientos, permite identificar herramientas mediante códigos QR y presenta indicadores, alertas y reportes para apoyar la operación del almacén.

## Datos institucionales

**Proyecto:** Sistema de Control de Herramientas para Tecnicasteel  
**Universidad:** Universidad Tecnológica de Tula-Tepeji  
**Programa educativo:** Ingeniería en Desarrollo y Gestión de Software  
**Grupo:** 9IDGS-G1  
**Empresa:** Tecnicasteel  
**Asignatura:** Administración de Proyectos de TI  
**Asesora académica:** Mtra. Odisey Porras  
**Asesores colaboradores:** Por registrar  
**Año:** 2026

## Autores

- Aleks Andrew Garcia Granados
- Jorge Alberto Rodríguez Enríquez
- Kevin Hernández Trejo

## Objetivo

Digitalizar el control de herramientas de Tecnicasteel para mantener actualizado el inventario, registrar responsables y fechas de préstamo, agilizar devoluciones mediante QR, detectar vencimientos y generar información útil para la toma de decisiones.

## Funcionalidades principales

- Autenticación mediante JWT y autorización basada en roles.
- Gestión de usuarios, empleados y categorías.
- Registro, consulta, actualización y baja de herramientas.
- Generación y lectura de códigos QR.
- Registro de préstamos y devoluciones.
- Historial y trazabilidad de movimientos.
- Dashboard con indicadores del inventario.
- Alertas de préstamos vencidos.
- Gestión de incidencias y mantenimientos.
- Reportes de préstamos, herramientas y pérdidas.
- Interfaz adaptable para escritorio y dispositivos móviles.

## Tecnologías utilizadas

### Frontend

- React 18, Vite 5 y Tailwind CSS 3.
- React Router, Axios y Recharts.
- html5-qrcode y qrcode.

### Backend

- Node.js y Express 4.
- MySQL2, JSON Web Token y bcryptjs.
- express-validator, Helmet y express-rate-limit.
- Nodemailer.

### Base de datos y gestión

- MySQL / Aiven con conexión SSL.
- Git, GitHub y Jira Software.

## Arquitectura

```text
Usuario
  |
  v
Frontend React + Tailwind (Vite)
  |
  | HTTP / JSON
  v
API REST Node.js + Express
  |
  | Consultas parametrizadas / transacciones
  v
MySQL en Aiven
```

El frontend consume la API mediante la ruta `/api`. El backend aplica autenticación, autorización, validaciones y reglas de negocio antes de acceder a MySQL mediante un pool de conexiones SSL.

## Estructura del repositorio

```text
TecnicasteelProyect/
|-- client/                 # Aplicación React
|   |-- src/
|   |   |-- components/     # Componentes reutilizables y layout
|   |   |-- context/        # Contexto de autenticación
|   |   |-- pages/          # Vistas funcionales
|   |   `-- services/       # Cliente de la API
|   `-- package.json
|-- server/                 # API REST
|   |-- src/
|   |   |-- config/         # Conexión con la base de datos
|   |   |-- controllers/    # Lógica de solicitudes
|   |   |-- middleware/     # Autenticación, roles y validaciones
|   |   |-- models/         # Acceso a datos
|   |   |-- routes/         # Endpoints
|   |   `-- app.js          # Punto de entrada del servidor
|   `-- package.json
|-- database/               # Esquema, migraciones y datos iniciales
|-- package.json            # Scripts generales
`-- README.md
```

## Requisitos previos

- Node.js 20 LTS o compatible.
- npm 10 o compatible.
- Instancia MySQL 8.0 o servicio Aiven MySQL.
- Certificado CA del proveedor de la base de datos.
- Git.

## Instalación

1. Clona el repositorio:

   ```bash
   git clone https://github.com/Kaysito/TecnicasteelProyect.git
   cd TecnicasteelProyect
   ```

2. Instala las dependencias:

   ```bash
   npm run install:all
   ```

3. Crea `server/.env` con la configuración de la sección siguiente.
4. Coloca el certificado de la base de datos en `server/src/config/ca.pem`.
5. Ejecuta primero `database/schema.sql` y después las migraciones necesarias sobre una base de datos de desarrollo. Revisa `database/seed.sql` antes de cargar datos de demostración.
6. Inicia frontend y backend:

   ```bash
   npm run dev
   ```

7. Abre `http://localhost:5173`. La API se ejecuta de forma predeterminada en `http://localhost:5000`.

## Variables de entorno

Crea el archivo `server/.env`. No subas credenciales reales al repositorio.

```dotenv
NODE_ENV=development
PORT=5000

DB_HOST=nombre-del-host
DB_PORT=3306
DB_USER=usuario
DB_PASSWORD=contraseña
DB_NAME=nombre-de-la-base

JWT_SECRET=utiliza-una-clave-larga-y-aleatoria
JWT_EXPIRES_IN=8h

CLIENT_URL=http://localhost:5173
FRONTEND_URL=http://localhost:5173
```

## Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia simultáneamente el frontend y el backend. |
| `npm run dev:client` | Inicia únicamente Vite. |
| `npm run dev:server` | Inicia únicamente la API con Nodemon. |
| `npm run install:all` | Instala todas las dependencias. |
| `npm run build` | Genera la compilación de producción del frontend. |

Desde `server/` también puede ejecutarse `npm start` para iniciar la API con Node.js.

## Endpoints principales

| Ruta base | Descripción |
|---|---|
| `/api/auth` | Inicio de sesión y perfil. |
| `/api/herramientas` | Inventario y códigos QR. |
| `/api/prestamos` | Préstamos, devoluciones y movimientos activos. |
| `/api/empleados` | Gestión de empleados. |
| `/api/categorias` | Categorías y plazos. |
| `/api/dashboard` | Resumen e indicadores. |
| `/api/alertas` | Consulta y lectura de alertas. |
| `/api/incidencias` | Registro y seguimiento de incidencias. |
| `/api/mantenimientos` | Control de mantenimientos. |
| `/api/reportes` | Reportes protegidos por rol. |

Las rutas, salvo el inicio de sesión, requieren `Authorization: Bearer <token-jwt>`.

## Gestión del proyecto

- **Repositorio:** [Kaysito/TecnicasteelProyect](https://github.com/Kaysito/TecnicasteelProyect)
- **Jira:** [Tecnicasteel-Planeación - Backlog](https://uttt-team-steelwork.atlassian.net/jira/software/projects/TP/boards/2/backlog)

El trabajo se organizó en épicas, historias y subtareas distribuidas entre los sprints de configuración, autenticación y catálogo, préstamos, dashboard y alertas, y reportes y cierre.

## Seguridad

- No publiques archivos `.env`, contraseñas, tokens ni cadenas de conexión.
- Utiliza una clave JWT diferente y robusta en cada ambiente.
- Mantén el certificado CA y las credenciales bajo control de acceso.
- Cambia o elimina las cuentas de demostración antes de desplegar.
- Ejecuta los scripts de datos iniciales únicamente en entornos controlados.
- Configura HTTPS y restringe CORS al dominio autorizado en producción.

## Estado del proyecto

Proyecto académico en desarrollo. Las funcionalidades deben validarse mediante pruebas técnicas y aceptación del usuario antes de considerarse listas para producción.

## Créditos y condiciones de uso

Este software fue desarrollado durante el cuatrimestre **mayo-agosto de 2026**, en la asignatura **Administración de Proyectos de TI**, como parte del programa educativo de **Ingeniería en Desarrollo y Gestión de Software** de la **Universidad Tecnológica de Tula-Tepeji**.

Los derechos morales pertenecen a sus autores.

Queda prohibida la eliminación de los créditos originales y el uso o modificación del código sin autorización de los autores.
