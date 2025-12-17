import React from "react";

export default function Topbar() {
  const nombre = localStorage.getItem("adminName") || "Administrador";

  return (
    <div className="d-flex justify-content-between align-items-center shadow-sm px-4 py-3 bg-white">
      <h4 className="m-0">Panel de Administración</h4>
      <div>
        <span className="fw-bold">{nombre}</span>
      </div>
    </div>
  );
}
