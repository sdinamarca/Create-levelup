import React, { useState } from "react";

export default function Registro() {
  const [mensaje, setMensaje] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje(null);
    setLoading(true);

    const nombre = e.target.nombre.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    const confirm = e.target.confirm_password.value;

    const telefono = e.target.telefono.value;
    const direccion = e.target.direccion.value;

    if (password !== confirm) {
      setMensaje("Las contraseñas no coinciden");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch(
        "https://levelup-funcional.onrender.com/api/usuarios/registro",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            userName: nombre,
            userEmail: email,
            userPassword: password,
            userPhone: telefono,
            userAdress: direccion,
          }),
        }
      );

      if (!res.ok) {
        const txt = await res.text();
        throw new Error(txt || "Error al registrar usuario");
      }

      const data = await res.json();

      // Guardar sesión
      localStorage.setItem("token", data.token);
      localStorage.setItem("usuario", JSON.stringify(data.usuario));

      setMensaje("Cuenta creada correctamente 🎉");

      setTimeout(() => {
        window.location.href = "/";
      }, 1000);
    } catch (err) {
      setMensaje("Error: " + err.message);
    }

    setLoading(false);
  };

  return (
    <div className="card">
      <h2>Crear Cuenta</h2>

      <form id="formRegistro" onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="nombre">Nombre de usuario</label>
            <input type="text" id="nombre" required />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="email">Correo Electrónico</label>
          <input type="email" id="email" required />
        </div>

        <div className="form-group">
          <label htmlFor="telefono">Teléfono</label>
          <input type="tel" id="telefono" required />
        </div>

        <div className="form-group">
          <label htmlFor="direccion">Dirección</label>
          <input type="text" id="direccion" required />
        </div>

        <div className="form-group">
          <label htmlFor="password">Contraseña</label>
          <input type="password" id="password" required />
        </div>

        <div className="form-group">
          <label htmlFor="confirm_password">Confirmar Contraseña</label>
          <input type="password" id="confirm_password" required />
        </div>

        <div style={{ margin: "10px 0" }}>
          <input type="checkbox" id="terminos" required />
          <label htmlFor="terminos" style={{ marginLeft: 8 }}>
            Acepto los términos y condiciones
          </label>
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Creando..." : "Crear Cuenta"}
        </button>
      </form>

      <br />
      <a href="/">&lt;- Volver al inicio</a>

      {mensaje && (
        <div className="alert" style={{ marginTop: 12 }}>
          {mensaje}
        </div>
      )}
    </div>
  );
}
