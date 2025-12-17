import React, { useEffect, useState } from "react";
import adminService from "../services/AdminService";
import AdminLayout from "../layout/AdminLayout";

export default function Users() {
  const [usuarios, setUsuarios] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [puntos, setPuntos] = useState(0);

  useEffect(() => {
    obtenerUsuarios();
  }, []);

  const obtenerUsuarios = async () => {
    const data = await adminService.getUsuarios();
    setUsuarios(data);
  };

  const abrirModal = (usuario) => {
    setSelectedUser(usuario);
    setPuntos(usuario.puntos);
  };

  const actualizarPuntos = async () => {
    const token = localStorage.getItem("token");
    const response = await fetch(
      `https://levelup-funcional.onrender.com/api/admin/usuarios/puntos?email=${selectedUser.userEmail}&puntos=${puntos}`,
      {
        method: "PUT",
        // 2. 🔥 AGREGAMOS LOS HEADERS CON EL TOKEN
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    obtenerUsuarios();
    setSelectedUser(null);
  };

  return (
    <AdminLayout>
      <div className="container py-4">
        <h2 className="mb-4">Usuarios</h2>

        <table className="table table-striped">
          <thead className="table-dark">
            <tr>
              <th>Nombre</th>
              <th>Email</th>
              <th>Puntos</th>
              <th>Rol</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {usuarios.map((u) => (
              <tr key={u.userId}>
                <td style={{ color: "Black" }}>{u.userName}</td>
                <td style={{ color: "Black" }}>{u.userEmail}</td>
                <td style={{ color: "Black" }}>{u.puntos}</td>
                <td style={{ color: "Black" }}>{u.rol?.nombre}</td>
                <td>
                  <button
                    className="btn btn-sm btn-primary"
                    onClick={() => abrirModal(u)}
                  >
                    Editar puntos
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {selectedUser && (
          <>
            <div className="modal-backdrop show" style={{ opacity: 0.7 }}>
              {" "}
            </div>

            <div className="modal d-block">
              <div className="modal-dialog modal-lg">
                <div className="modal-content p-4">
                  <h4>Editar puntos de {selectedUser.userName}</h4>
                  <input
                    type="number"
                    className="form-control mt-3"
                    value={puntos}
                    onChange={(e) => setPuntos(e.target.value)}
                  />

                  <div className="mt-3 d-flex justify-content-between">
                    <button
                      className="btn btn-secondary"
                      onClick={() => setSelectedUser(null)}
                    >
                      Cancelar
                    </button>
                    <button
                      className="btn btn-success"
                      onClick={actualizarPuntos}
                    >
                      Guardar cambios
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </AdminLayout>
  );
}
