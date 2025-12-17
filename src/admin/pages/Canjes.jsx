import React, { useEffect, useState } from "react";
import canjeService from "../services/CanjeService";
import AdminLayout from "../layout/AdminLayout";
export default function Canjes() {
  const [canjes, setCanjes] = useState([]);

  useEffect(() => {
    cargarCanjes();
  }, []);

  const cargarCanjes = async () => {
    const data = await canjeService.list();
    setCanjes(data);
  };

  const aprobar = async (id) => {
    await canjeService.aprobar(id);
    cargarCanjes();
  };

  const rechazar = async (id) => {
    await canjeService.rechazar(id);
    cargarCanjes();
  };

  return (
    <AdminLayout>
      <div className="container py-4">
        <h2 className="mb-4">Canjes</h2>

        <table className="table table-bordered">
          <thead className="table-dark">
            <tr>
              <th>Usuario</th>
              <th>Producto</th>
              <th>Puntos</th>
              <th>Estado</th>
              <th>Fecha</th>
              <th></th>
            </tr>
          </thead>
          {/* ✅ Forma Correcta en React: Se usa ` ` para envolver el CSS */}
          <style>{`
  td {
    color: black !important;
  }
`}</style>
          <tbody>
            {canjes.map((c) => (
              <tr key={c.idCanje}>
                <td>{c.usuario?.userName}</td>
                <td>{c.producto?.nombre}</td>
                <td>{c.puntosCanjeados}</td>
                <td>{c.estado}</td>
                <td>{c.fecha?.replace("T", " ")}</td>

                <td className="d-flex gap-2">
                  {c.estado === "PENDIENTE" && (
                    <>
                      <button
                        className="btn btn-success btn-sm"
                        onClick={() => aprobar(c.idCanje)}
                      >
                        Aprobar
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => rechazar(c.idCanje)}
                      >
                        Rechazar
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}
