import { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get(`${API_URL}/dashboard/resumen`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setData(res.data.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Error al cargar el dashboard');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-amber-500"></div>
      </div>
    );
  }

  if (error) {
    return <p className="text-red-600 bg-red-50 p-4 rounded-lg">{error}</p>;
  }

  const cards = [
    { titulo: 'Herramientas disponibles', valor: data?.herramientas ?? 0, icono: '🔧' },
    { titulo: 'Préstamos activos', valor: data?.prestamosActivos ?? 0, icono: '📋' },
    { titulo: 'Empleados registrados', valor: data?.empleados ?? 0, icono: '👷' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card) => (
          <div key={card.titulo} className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">{card.titulo}</p>
                <p className="text-3xl font-bold">{card.valor}</p>
              </div>
              <span className="text-4xl">{card.icono}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
