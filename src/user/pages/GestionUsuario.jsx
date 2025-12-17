import React, { useState, useEffect } from "react";
import { useAuth } from "../hooks/useAuth";

export default function GestionUsuario() {
  const usuario = useAuth();

  const [active, setActive] = useState("personal");
  const [datos, setDatos] = useState({
    nombre: "",
    correo: "",
    telefono: "",
    direccion: "",
    avatar: "",
  });

  const [compras, setCompras] = useState([]);

  // ============================
  // Cargar datos de usuario
  // ============================
  useEffect(() => {
    if (!usuario) return;

    fetch(
      `https://levelup-funcional.onrender.com/api/usuarios/${usuario.userId}`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    )
      .then((res) => res.json())
      .then((data) => {
        console.log("RESPUESTA DEL BACKEND:", data); // 👈 AGREGA ESTO

        setDatos({
          nombre: data.userName,
          correo: data.userEmail,
          telefono: data.userPhone,
          direccion: data.userAdress,
          avatar: data.avatarUrl,
        });
      });
  }, []);

  // ============================
  // Guardar cambios personales
  // ============================
  const guardarCambios = () => {
    fetch(
      `https://levelup-funcional.onrender.com/api/usuarios/${usuario.userId}`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userName: datos.nombre,
          userEmail: datos.correo,
          userPhone: datos.telefono,
          userAdress: datos.direccion,
        }),
      }
    ).then((res) => {
      if (res.ok) alert("Datos actualizados correctamente");
      else alert("Error al actualizar");
    });
  };

  return (
    <div className="container">
      <h1 className="titular">Gestión de Usuario</h1>
      <h3>Administra tu información personal</h3>

      {/* ==============================
          PERFIL SUPERIOR
      =============================== */}
      <div className="perfil-usuario">
        <div className="info-perfil">
          <img
            src={usuario.usuario.avatarUrl || "/default-avatar.png"}
            alt="avatar"
          />
          <div className="info-usuario">
            <h1>{usuario.usuario.userName}</h1>
            <h3>{usuario.usuario.userEmail}</h3>
          </div>
        </div>
        <button>Cambiar Foto</button>
      </div>

      {/* ==============================
          MENU
      =============================== */}
      <div className="menu-usuario">
        <ul>
          {["personal", "compras", "preferencias", "seguridad"].map((item) => (
            <li key={item}>
              <a
                href="#"
                className={active === item ? "activo" : ""}
                onClick={(e) => {
                  e.preventDefault();
                  setActive(item);
                }}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* ==============================
          INFORMACIÓN PERSONAL
      =============================== */}
      {active === "personal" && (
        <div className="contenido activo">
          <div className="card">
            <h2>Información Personal</h2>

            <div className="form-row">
              <div className="form-group">
                <label>Nombre</label>
                <input
                  type="text"
                  value={datos.nombre}
                  onChange={(e) =>
                    setDatos({ ...datos, nombre: e.target.value })
                  }
                />
              </div>

              <div className="form-group">
                <label>Correo</label>
                <input
                  type="email"
                  value={datos.correo}
                  onChange={(e) =>
                    setDatos({ ...datos, correo: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Teléfono</label>
                <input
                  type="tel"
                  value={datos.telefono}
                  onChange={(e) =>
                    setDatos({ ...datos, telefono: e.target.value })
                  }
                />
              </div>

              <div className="form-group">
                <label>Dirección</label>
                <input
                  type="text"
                  value={datos.direccion}
                  onChange={(e) =>
                    setDatos({ ...datos, direccion: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="botones">
              <button className="btn-secundario">Cancelar</button>
              <button className="btn-primario" onClick={guardarCambios}>
                Guardar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==============================
          HISTORIAL DE COMPRAS
      =============================== */}
      {active === "compras" && (
        <div className="contenido activo">
          <div className="card">
            <h2>Historial de Compras</h2>

            {compras.length === 0 ? (
              <p>No tienes compras registradas.</p>
            ) : (
              compras.map((c) => (
                <div key={c.pedidoId} className="compra-item">
                  <h4>Pedido #{c.pedidoId}</h4>
                  <p>Total: ${c.total.toLocaleString("es-CL")}</p>
                  <p>Fecha: {c.fecha}</p>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Las secciones de preferencias y seguridad siguen igual... */}
    </div>
  );
}
