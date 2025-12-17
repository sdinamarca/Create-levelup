import React from "react";
import { useCart } from "./user/context/CartContext";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import AdminHome from "./admin/pages/AdminHome";
import Dashboard from "./admin/pages/Dashboard";
import Users from "./admin/pages/Users";
import UserList from "./admin/pages/UserList";
import Products from "./admin/pages/Products";
import Canjes from "./admin/pages/Canjes";

// USER:
import Home from "./user/pages/Home";
import Login from "./user/pages/Login";
import Registro from "./user/pages/Registro";
import PreferidosPerfil from "./user/pages/PreferidosPerfil";
import Carrito from "./user/pages/Carrito";
import Resenia from "./user/pages/Resenia";
import GestionUsuario from "./user/pages/GestionUsuario";
import Nav from "./user/components/nav";

import "./assets/style.css";

export default function App() {
  const { cart } = useCart();

  return (
    <>
      <Nav />

      <Routes>
        {/* Rutas usuario */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/perfil" element={<PreferidosPerfil />} />
        <Route path="/carrito" element={<Carrito />} />
        <Route path="/resenia" element={<Resenia />} />
        <Route path="/gestion-usuario" element={<GestionUsuario />} />

        {/* ADMIN */}
        <Route path="/admin" element={<AdminHome />} />
        <Route path="/admin/dashboard" element={<Dashboard />} />
        <Route path="/admin/users" element={<Users />} />
        <Route path="/admin/user-list" element={<UserList />} />
        <Route path="/admin/products" element={<Products />} />
        <Route path="/admin/canjes" element={<Canjes />} />
      </Routes>

      <a
        href="https://wa.me/56945002960"
        className="whatsapp-float"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat en WhatsApp"
      >
        <i className="fa-brands fa-whatsapp whatsapp-icon" />
      </a>
    </>
  );
}
