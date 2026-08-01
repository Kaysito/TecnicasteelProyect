import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../services/api'

export default function GestionUsuarios() {
  const [usuarios, setUsuarios] = useState([])
  useEffect(() => { api.get('/api/usuarios').catch(() => {}) }, [])

  return (
    <div className="space-y-lg">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-semibold text-primary tracking-tight">Gestión de Usuarios</h2>
        <Link to="/usuarios/nuevo" className="bg-primary text-on-primary px-md py-sm font-mono text-xs uppercase tracking-widest flex items-center gap-xs">
          <span className="material-symbols-outlined">add</span> Nuevo
        </Link>
      </div>
      <p className="text-on-surface-variant text-sm">Los usuarios del sistema se gestionan directamente desde el backend por seguridad. Contacta al administrador.</p>
    </div>
  )
}
