const API = "https://levelup-funcional.onrender.com/api/admin/canjes";

const getToken = () => localStorage.getItem("token");

// ===============================
// LISTAR CANJES
// ===============================
const list = async () => {
  const res = await fetch(API, {
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${getToken()}`,
    },
  });

  const raw = await res.text();

  if (!res.ok) {
    console.error("Error:", res.status, raw);
    throw new Error("Error cargando canjes");
  }

  if (!raw || raw.trim() === "") {
    return [];
  }

  return JSON.parse(raw);
};

// ===============================
// APROBAR CANJE
// ===============================
const aprobar = async (id) => {
  const res = await fetch(`${API}/${id}/aprobar`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  });

  if (!res.ok) {
    console.error("Error:", res.status, await res.text());
    throw new Error("Error al aprobar canje");
  }

  return await res.text();
};

// ===============================
// RECHAZAR CANJE
// ===============================
const rechazar = async (id) => {
  const res = await fetch(`${API}/${id}/rechazar`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  });

  if (!res.ok) {
    console.error("Error:", res.status, await res.text());
    throw new Error("Error al rechazar canje");
  }

  return await res.text();
};

export default {
  list,
  aprobar,
  rechazar,
};
