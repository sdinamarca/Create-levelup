import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const route = useLocation().pathname;

  const linkStyle = (path) =>
    `d-block px-3 py-2 mb-2 rounded ${
      route === path ? "bg-primary text-white" : "text-light"
    }`;

  return (
    <div className="bg-dark text-light p-3" style={{ width: 240 }}>
      <h3 className="text-center mb-4">LevelUp Admin</h3>

      <nav>
        <Link className={linkStyle("/admin/dashboard")} to="/admin/dashboard">
          📊 Dashboard
        </Link>
        <Link className={linkStyle("/admin/user-list")} to="/admin/user-list">
          👥 Usuarios
        </Link>
        <Link className={linkStyle("/admin/usuarios")} to="/admin/users">
          💰 Puntos Usuarios
        </Link>
        <Link className={linkStyle("/admin/productos")} to="/admin/products">
          🎁 Productos
        </Link>
        <Link className={linkStyle("/admin/canjes")} to="/admin/canjes">
          🔄 Canjes
        </Link>
      </nav>
    </div>
  );
}
