import React, { useEffect, useState } from "react";
import AdminLayout from "../layout/AdminLayout";
import adminService from "../services/AdminService";
import StatsCard from "../components/StatsCard";

export default function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    adminService.getStats().then(setStats);
  }, []);

  if (!stats) return <p>Cargando...</p>;

  return (
    <AdminLayout>
      <h2 className="mb-4">Resumen General</h2>

      <div className="row g-4">
        <div className="col-md-3">
          <StatsCard
            title="Usuarios registrados"
            value={stats.totalUsuarios}
            icon="👥"
          />
        </div>

        <div className="col-md-3">
          <StatsCard
            title="Puntos circulando"
            value={stats.totalPuntos}
            icon="💎"
          />
        </div>

        <div className="col-md-3">
          <StatsCard
            title="Canjes realizados"
            value={stats.totalCanjes}
            icon="🔄"
          />
        </div>

        <div className="col-md-3">
          <StatsCard
            title="Productos activos"
            value={stats.totalProductos}
            icon="🎁"
          />
        </div>
      </div>
    </AdminLayout>
  );
}
