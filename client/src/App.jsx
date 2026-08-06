import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import Layout from './components/Layout/Layout'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Inventario from './pages/Inventario'
import RegistrarHerramienta from './pages/RegistrarHerramienta'
import AdministrarHerramientas from './pages/AdministrarHerramientas'
import RegistrarPrestamo from './pages/RegistrarPrestamo'
import RegistrarDevolucion from './pages/RegistrarDevolucion'
import GestionEmpleados from './pages/GestionEmpleados'
import RegistrarEmpleado from './pages/RegistrarEmpleado'
import GestionUsuarios from './pages/GestionUsuarios'
import RegistrarUsuario from './pages/RegistrarUsuario'
import Alertas from './pages/Alertas'
import Incidencias from './pages/Incidencias'
import Mantenimiento from './pages/Mantenimiento'
import Reportes from './pages/Reportes'
import Historial from './pages/Historial'
import Categorias from './pages/Categorias'
import GenerarQR from './pages/GenerarQR'
import Perfil from './pages/Perfil'
import Ayuda from './pages/Ayuda'
import Configuracion from './pages/Configuracion'

function PrivateRoute({ children }) {
  const { usuario, loading } = useAuth()
  if (loading) return <div className="flex items-center justify-center min-h-screen"><div className="animate-spin h-10 w-10 border-4 border-primary border-t-transparent rounded-full" /></div>
  return usuario ? children : <Navigate to="/login" replace />
}

function PublicRoute({ children }) {
  const { usuario, loading } = useAuth()
  if (loading) return null
  return usuario ? <Navigate to="/dashboard" replace /> : children
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
      <Route path="/" element={<PrivateRoute><Layout /></PrivateRoute>}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="inventario" element={<Inventario />} />
        <Route path="herramientas/nueva" element={<RegistrarHerramienta />} />
        <Route path="herramientas" element={<AdministrarHerramientas />} />
        <Route path="prestamos/nuevo" element={<RegistrarPrestamo />} />
        <Route path="devoluciones/nueva" element={<RegistrarDevolucion />} />
        <Route path="empleados" element={<GestionEmpleados />} />
        <Route path="empleados/nuevo" element={<RegistrarEmpleado />} />
        <Route path="usuarios" element={<GestionUsuarios />} />
        <Route path="usuarios/nuevo" element={<RegistrarUsuario />} />
        <Route path="alertas" element={<Alertas />} />
        <Route path="incidencias" element={<Incidencias />} />
        <Route path="mantenimientos" element={<Mantenimiento />} />
        <Route path="reportes" element={<Reportes />} />
        <Route path="historial" element={<Historial />} />
        <Route path="categorias" element={<Categorias />} />
        <Route path="qr" element={<GenerarQR />} />
        <Route path="perfil" element={<Perfil />} />
        <Route path="ayuda" element={<Ayuda />} />
        <Route path="configuracion" element={<Configuracion />} />
      </Route>
    </Routes>
  )
}
