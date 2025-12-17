const API = "https://levelup-funcional.onrender.com/api/admin";
const API2 = "https://levelup-funcional.onrender.com/api";

const getToken = () => localStorage.getItem("token");

const getUsuarios = async () => {
  const res = await fetch(`${API}/usuarios`, {
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${getToken()}`,
    },
  });

  // lee body solo UNA vez
  const raw = await res.text();

  if (!res.ok) {
    console.error("Error:", res.status, raw);
    throw new Error("Error cargando usuarios");
  }

  if (!raw || raw.trim() === "") {
    console.warn("Backend devolvió body vacío");
    return [];
  }

  try {
    return JSON.parse(raw);
  } catch (e) {
    console.error("JSON inválido:", raw);
    throw new Error("No se pudo procesar el JSON del servidor");
  }
};

const getProductos = async () => {
  const res = await fetch(`${API2}/productos`, {
    headers: {
      Accept: "application/json",
    },
  });

  const raw = await res.text();

  if (!res.ok) {
    console.error("Error:", res.status, raw);
    throw new Error("Error cargando productos");
  }

  if (!raw || raw.trim() === "") return [];
  return JSON.parse(raw);
};

const crearProducto = async (body) => {
  const res = await fetch(`${API2}/productos`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`,
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) throw new Error("Error al crear producto");
  return res;
};

const actualizarProducto = async (id, body) => {
  const res = await fetch(`${API2}/productos/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`,
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) throw new Error("Error al actualizar producto");
  return res;
};

const eliminarProducto = async (id) => {
  const res = await fetch(`${API2}/productos/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${getToken()}` },
  });

  if (!res.ok) throw new Error("Error al eliminar producto");
  return res;
};

// ===================================
// STATS (DASHBOARD)
// ===================================
const getStats = async () => {
  const res = await fetch(`${API2}/admin/stats`, {
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${getToken()}`,
    },
  });

  const raw = await res.text();

  if (!res.ok) {
    console.error("Error:", res.status, raw);
    throw new Error("Error cargando estadísticas");
  }

  if (!raw || raw.trim() === "") return null;
  return JSON.parse(raw);
};

// ===================================
// EXPORTAR
// ===================================
export default {
  getUsuarios,
  getProductos,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
  getStats,
};
