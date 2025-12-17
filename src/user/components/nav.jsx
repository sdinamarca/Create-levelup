import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../hooks/useAuth";

export default function Header() {
  const { cart } = useCart();
  const { isLogged, usuario } = useAuth();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
    window.location.href = "/";
  };

  // 🔥 Corrección importante:
  const esAdmin = usuario?.rol?.rolId === 1;

  return (
    <header className="navBar">
      <div className="header-content">
        {/* LOGO */}
        <Link to="/" className="logo">
          LEVEL-UP
        </Link>

        {/* MENÚ PRINCIPAL */}
        <nav className="main-menu">
          <Link to="/" className="nav-item">
            Inicio
          </Link>

          <Link to="/resenia" className="nav-item">
            Reseñas
          </Link>

          {isLogged && (
            <Link to="/gestion-usuario" className="nav-item">
              Mi Perfil
            </Link>
          )}

          {esAdmin && (
            <Link to="/admin/dashboard" className="nav-item">
              Panel Admin
            </Link>
          )}

          {/* Carrito siempre visible */}
          <Link to="/carrito" className="nav-item">
            🛒 Carrito ({cart.length})
          </Link>
        </nav>

        {/* BOTONES DERECHA */}
        <div className="nav-buttons">
          {!isLogged && (
            <>
              <Link to="/login" className="btn btn-primary">
                Iniciar Sesión
              </Link>

              <Link to="/registro" className="btn btn-secondary">
                Registrarse
              </Link>
            </>
          )}

          {isLogged && (
            <>
              <a href="/gestion-usuario" style={{ textDecoration: "none" }}>
                <span className="user-name">👤 {usuario?.userName}</span>
              </a>
              <button className="btn btn-danger" onClick={handleLogout}>
                Cerrar Sesión
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
