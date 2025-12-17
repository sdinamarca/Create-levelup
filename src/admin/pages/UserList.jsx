import React, { useEffect, useState } from "react";
import AdminLayout from "../layout/AdminLayout";
import adminService from "../services/AdminService";

export default function UsersList() {
  const [usuarios, setUsuarios] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);

  // Estado para manejar el formulario del DTO completo
  const [formData, setFormData] = useState({
    userName: "",
    userEmail: "",
    userPhone: "",
    userAdress: "", // Nota: Debe coincidir exactamente con tu DTO (aunque tenga error ortográfico en Java)
    avatarUrl: "",
    userPassword: "", // Opcional
  });

  // Cargar usuarios al iniciar
  useEffect(() => {
    cargarUsuarios();
  }, []);

  const cargarUsuarios = async () => {
    try {
      const data = await adminService.getUsuarios();
      setUsuarios(data);
    } catch (error) {
      console.error("Error al cargar usuarios:", error);
    }
  };

  // Preparar el modal con los datos del usuario seleccionado
  const abrirModal = (usuario) => {
    setSelectedUser(usuario);
    // Rellenamos el estado con los datos actuales del usuario
    setFormData({
      userName: usuario.userName || "",
      userEmail: usuario.userEmail || "",
      userPhone: usuario.userPhone || "",
      userAdress: usuario.userAdress || "",
      avatarUrl: usuario.avatarUrl || "",
      userPassword: "", // La contraseña la dejamos vacía, solo se envía si se quiere cambiar
    });
  };

  // Manejar cambios en los inputs del formulario
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Guardar cambios en el Backend
  const handleGuardarCambios = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("No hay sesión activa");
      return;
    }

    try {
      // ACTUALIZACIÓN: URL apunta a /api/usuario/{id}
      const response = await fetch(
        `https://levelup-funcional.onrender.com/api/usuarios/${selectedUser.userId}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json", // Importante para enviar el DTO
          },
          // Enviamos el objeto formData completo que coincide con UsuarioUpdateDTO
          body: JSON.stringify(formData),
        }
      );

      if (response.ok) {
        await cargarUsuarios(); // Recargamos la lista
        setSelectedUser(null); // Cerramos el modal
        alert("Usuario actualizado con éxito");
      } else {
        const errorData = await response.text();
        alert(`Error: ${errorData || "No se pudo actualizar"}`);
      }
    } catch (error) {
      console.error("Error de conexión:", error);
      alert("Error al conectar con el servidor");
    }
  };

  return (
    <AdminLayout>
      <style>{`
  td {
    color: black !important;
  }
`}</style>
      <div className="container py-4">
        <h2 className="mb-4">Gestión de Usuarios</h2>

        {/* TABLA DE USUARIOS */}
        <div className="table-responsive">
          <table className="table table-bordered table-striped table-hover">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Usuario</th>
                <th>Email</th>
                <th>Teléfono</th>
                <th>Rol</th>
                <th className="text-center">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {usuarios.map((u) => (
                <tr key={u.userId}>
                  <td>{u.userId}</td>
                  <td>{u.userName}</td>
                  <td>{u.userEmail}</td>
                  <td>{u.userPhone || "N/A"}</td>
                  <td>
                    <span
                      className={`badge ${
                        u.rol?.rolId === 1 ? "bg-danger" : "bg-secondary"
                      }`}
                    >
                      {u.rol?.nombre || "N/A"}
                    </span>
                  </td>
                  <td className="text-center">
                    <button
                      className="btn btn-warning btn-sm"
                      onClick={() => abrirModal(u)}
                    >
                      ✏️ Editar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* --- MODAL DE EDICIÓN --- */}
        {selectedUser && (
          <>
            <div className="modal-backdrop show" style={{ opacity: 0.5 }}></div>
            <div className="modal d-block" tabIndex="-1">
              <div className="modal-dialog">
                <div className="modal-content">
                  <div className="modal-header bg-primary text-white">
                    <h5 className="modal-title">Editar Usuario</h5>
                    <button
                      type="button"
                      className="btn-close btn-close-white"
                      onClick={() => setSelectedUser(null)}
                    ></button>
                  </div>

                  <div className="modal-body">
                    <form>
                      {/* Nombre */}
                      <div className="mb-3">
                        <label className="form-label">Nombre de Usuario</label>
                        <input
                          type="text"
                          className="form-control"
                          name="userName"
                          value={formData.userName}
                          onChange={handleChange}
                        />
                      </div>

                      {/* Email */}
                      <div className="mb-3">
                        <label className="form-label">Email</label>
                        <input
                          type="email"
                          className="form-control"
                          name="userEmail"
                          value={formData.userEmail}
                          onChange={handleChange}
                        />
                      </div>

                      {/* Teléfono */}
                      <div className="mb-3">
                        <label className="form-label">Teléfono</label>
                        <input
                          type="text"
                          className="form-control"
                          name="userPhone"
                          value={formData.userPhone}
                          onChange={handleChange}
                        />
                      </div>

                      {/* Dirección */}
                      <div className="mb-3">
                        <label className="form-label">Dirección</label>
                        <input
                          type="text"
                          className="form-control"
                          name="userAdress"
                          // OJO: name="userAdress" debe coincidir con tu DTO en Java
                          value={formData.userAdress}
                          onChange={handleChange}
                        />
                      </div>

                      {/* Password (Opcional) */}
                      <div className="mb-3">
                        <label className="form-label text-muted">
                          Nueva Contraseña{" "}
                          <small>(Dejar vacío para mantener la actual)</small>
                        </label>
                        <input
                          type="password"
                          className="form-control"
                          name="userPassword"
                          value={formData.userPassword}
                          onChange={handleChange}
                          placeholder="******"
                        />
                      </div>
                    </form>
                  </div>

                  <div className="modal-footer">
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setSelectedUser(null)}
                    >
                      Cancelar
                    </button>
                    <button
                      type="button"
                      className="btn btn-success"
                      onClick={handleGuardarCambios}
                    >
                      Guardar Cambios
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
