import React, { useEffect, useState } from "react";
import userCanjeService from "../services/CanjeService";

export default function PreferidosPerfil() {
  const [usuario, setUsuario] = useState(null);
  const [historial, setHistorial] = useState([]);
  const [mensaje, setMensaje] = useState(null);

  // Aquí asumimos que guardaste el usuario en localStorage al hacer login:
  // localStorage.setItem("usuario", JSON.stringify(usuario));

  useEffect(() => {
    const u = JSON.parse(localStorage.getItem("usuario"));
    if (!u) return;

    setUsuario(u);

    // cargar historial real del backend
    userCanjeService
      .misCanjes(u.userId)
      .then((data) => setHistorial(data))
      .catch(() => {});
  }, []);

  const mostrarToast = (msg) => {
    setMensaje(msg);
    setTimeout(() => setMensaje(null), 2500);
  };

  const canjear = async (producto) => {
    try {
      const result = await userCanjeService.crearCanje(
        usuario.userId,
        producto.idProducto
      );

      mostrarToast("Canje realizado correctamente");

      // reducir puntos en pantalla
      setUsuario((prev) => ({
        ...prev,
        puntos: prev.puntos - producto.puntosNecesarios,
      }));

      // actualizar historial
      setHistorial((prev) => [...prev, result]);
    } catch (err) {
      mostrarToast(err.message);
    }
  };

  if (!usuario) return <p>Cargando...</p>;

  return (
    <div className="container py-4">
      <h1 className="text-center mb-4">Perfil LevelUp</h1>

      <div className="card p-4 text-center mb-4">
        <h2>Bienvenido, {usuario.userName}</h2>
        <p>
          Puntos actuales: <strong>{usuario.puntos}</strong>
        </p>
      </div>

      {/* Historial real */}
      <div className="card p-3 mb-4">
        <h3>Historial de Canjes</h3>

        <table className="table table-striped mt-3">
          <thead className="table-dark">
            <tr>
              <th>Producto</th>
              <th>Puntos</th>
              <th>Estado</th>
              <th>Fecha</th>
            </tr>
          </thead>

          <tbody>
            {historial.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center text-muted">
                  Sin canjes todavía.
                </td>
              </tr>
            ) : (
              historial.map((c, i) => (
                <tr key={i}>
                  <td>{c.producto?.nombre}</td>
                  <td>{c.puntosCanjeados}</td>
                  <td>{c.estado}</td>
                  <td>{c.fecha?.replace("T", " ")}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {mensaje && <div className="alert alert-primary mt-3">{mensaje}</div>}
    </div>
  );
}
