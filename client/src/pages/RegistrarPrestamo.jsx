import { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export default function RegistrarPrestamo() {
  const [paso, setPaso] = useState(1);
  const [herramientas, setHerramientas] = useState([]);
  const [empleados, setEmpleados] = useState([]);
  const [form, setForm] = useState({
    id_herramienta: '',
    id_empleado: '',
    fecha_prestamo: '',
    plazo_devolucion: 3,
    observaciones: '',
  });
  const [mensaje, setMensaje] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const headers = { Authorization: `Bearer ${token}` };
    axios
      .get(`${API_URL}/herramientas`, { headers })
      .then((res) => setHerramientas(res.data.data))
      .catch(() => setMensaje({ tipo: 'error', texto: 'Error al cargar herramientas' }));
    axios
      .get(`${API_URL}/empleados`, { headers })
      .then((res) => setEmpleados(res.data.data))
      .catch(() => setMensaje({ tipo: 'error', texto: 'Error al cargar empleados' }));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post(`${API_URL}/prestamos`, form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMensaje({ tipo: 'ok', texto: res.data.message });
      setForm({
        id_herramienta: '',
        id_empleado: '',
        fecha_prestamo: '',
        plazo_devolucion: 3,
        observaciones: '',
      });
      setPaso(1);
    } catch (err) {
      setMensaje({ tipo: 'error', texto: err.response?.data?.message || 'Error al registrar' });
    }
  };

  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Registrar préstamo</h1>
      {mensaje && (
        <p
          className={`p-3 rounded-lg mb-4 ${
            mensaje.tipo === 'ok' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
          }`}
        >
          {mensaje.texto}
        </p>
      )}
      <form onSubmit={handleSubmit} className="space-y-4 bg-white rounded-lg shadow p-6">
        <label className="block">
          <span className="text-sm font-medium text-gray-700">Herramienta</span>
          <select
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500"
            value={form.id_herramienta}
            onChange={(e) => setForm({ ...form, id_herramienta: e.target.value })}
            required
          >
            <option value="">Seleccione...</option>
            {herramientas.map((h) => (
              <option key={h.id_herramienta} value={h.id_herramienta}>
                {h.nombre}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="text-sm font-medium text-gray-700">Empleado</span>
          <select
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500"
            value={form.id_empleado}
            onChange={(e) => setForm({ ...form, id_empleado: e.target.value })}
            required
          >
            <option value="">Seleccione...</option>
            {empleados.map((e) => (
              <option key={e.id_empleado} value={e.id_empleado}>
                {e.nombre}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="text-sm font-medium text-gray-700">Fecha de préstamo</span>
          <input
            type="date"
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500"
            value={form.fecha_prestamo}
            onChange={(e) => setForm({ ...form, fecha_prestamo: e.target.value })}
            required
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-gray-700">Plazo de devolución (días)</span>
          <input
            type="number"
            min="1"
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500"
            value={form.plazo_devolucion}
            onChange={(e) => setForm({ ...form, plazo_devolucion: e.target.value })}
            required
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-gray-700">Observaciones</span>
          <textarea
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500"
            rows="3"
            value={form.observaciones}
            onChange={(e) => setForm({ ...form, observaciones: e.target.value })}
          />
        </label>
        <button
          type="submit"
          className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold py-2 px-4 rounded-md"
        >
          Registrar préstamo
        </button>
      </form>
    </div>
  );
}
