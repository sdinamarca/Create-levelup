import React, { useState, useRef, useEffect } from "react";

export default function PreferidosInicio() {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [codigoReferido, setCodigoReferido] = useState("");
  const [mensaje, setMensaje] = useState(null);
  const timeoutRef = useRef(null);

  useEffect(() => {
    return () => timeoutRef.current && clearTimeout(timeoutRef.current);
  }, []);

  function mostrarMensaje(texto, tipo = "success") {
    setMensaje({ text: texto, tipo });
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setMensaje(null), 5000);
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      nombre: nombre.trim(),
      correo: correo.trim(),
      password,
      codigoReferido: codigoReferido.trim(),
    };

    try {
      const response = await fetch(
        "hhttps://levelup-funcional.onrender.com/api/usuarios/registrar",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        mostrarMensaje(data.message || "Error en el registro", "danger");
        return;
      }

      // Mensajes desde backend
      mostrarMensaje(data.message || "Registro exitoso", "success");

      // Reset
      setNombre("");
      setCorreo("");
      setPassword("");
      setCodigoReferido("");
    } catch (error) {
      mostrarMensaje("Error de conexión con el servidor.", "danger");
      console.error(error);
    }
  };

  return (
    <div className="container py-5">
      <h1 className="text-center mb-4">Registro LevelUp</h1>

      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card p-4">
            <h2 className="justify-content-center" style={{ display: "flex" }}>
              Crear Cuenta
            </h2>
            <p className="subtitulo">
              Completa los datos para crear tu cuenta LevelUp
            </p>

            <form id="formRegistro" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="nombre">Nombre</label>
                  <input
                    type="text"
                    id="nombre"
                    placeholder="Nombre completo"
                    required
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="correo">Correo Electrónico</label>
                  <input
                    type="email"
                    id="correo"
                    placeholder="Correo electrónico"
                    required
                    value={correo}
                    onChange={(e) => setCorreo(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="password">Contraseña</label>
                <input
                  type="password"
                  id="password"
                  placeholder="Contraseña"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="codigoReferido">
                  Código de referido (opcional)
                </label>
                <input
                  type="text"
                  id="codigoReferido"
                  placeholder="Código de referido (opcional)"
                  value={codigoReferido}
                  onChange={(e) => setCodigoReferido(e.target.value)}
                />
              </div>

              <div className="botones">
                <button type="submit" className="boton-guardar">
                  Crear Cuenta
                </button>
              </div>
            </form>

            <a href="/login" className="link-login">
              O iniciar sesión
            </a>

            <div
              id="mensaje"
              className={`alert ${
                mensaje ? `alert-${mensaje.tipo}` : "d-none"
              }`}
              role="alert"
              style={{ marginTop: 12 }}
            >
              {mensaje ? mensaje.text : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
