import React, { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch(
        "https://levelup-funcional.onrender.com/api/usuarios/login",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        }
      );

      if (!res.ok) {
        const errorData = await res.json();
        setError(errorData.message || "Error al iniciar sesión");
        setLoading(false);
        return;
      }

      const data = await res.json();

      // Guardar token y usuario
      localStorage.setItem("token", data.token);
      localStorage.setItem("usuario", JSON.stringify(data.usuario));

      window.location.href = "/"; // Redirigir al Home o Dashboard
    } catch (err) {
      console.error(err);
      setError("Error de conexión con el servidor");
    }

    setLoading(false);
  };

  return (
    <div
      className="card shadow"
      style={{ maxWidth: 420, margin: "60px auto", padding: 30 }}
    >
      <h2 className="text-center mb-4">Iniciar Sesión</h2>

      {error && <div className="alert alert-danger text-center">{error}</div>}

      <form onSubmit={handleSubmit}>
        {/* EMAIL */}
        <div className="form-group mb-3">
          <label className="fw-semibold">Correo Electrónico</label>
          <input
            type="email"
            className="form-control"
            value={email}
            required
            onChange={(e) => setEmail(e.target.value)}
            placeholder="correo@ejemplo.com"
          />
        </div>

        {/* PASSWORD */}
        <div className="form-group mb-2">
          <label className="fw-semibold">Contraseña</label>
          <input
            type="password"
            className="form-control"
            value={password}
            required
            onChange={(e) => setPassword(e.target.value)}
            placeholder="********"
          />
        </div>

        <a href="#" className="small d-block mb-3">
          ¿Olvidaste tu contraseña?
        </a>

        <button
          type="submit"
          className="btn btn-primary w-100"
          disabled={loading}
        >
          {loading ? "Ingresando..." : "Iniciar sesión"}
        </button>
      </form>

      <p className="mt-3 text-center">
        ¿No tienes una cuenta? <a href="/registro">Regístrate</a>
      </p>

      <div className="text-center mt-2">
        <a href="/">&lt;- Volver al inicio</a>
      </div>
    </div>
  );
}
