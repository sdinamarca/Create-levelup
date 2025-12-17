const BASE = "https://levelup-funcional.onrender.com/api/canjes";

const userCanjeService = {
  // Crear un canje (usuario)
  crearCanje: async (usuarioId, productoId) => {
    const res = await fetch(
      `${BASE}/crear?usuarioId=${usuarioId}&productoId=${productoId}`,
      { method: "POST" }
    );

    if (!res.ok) {
      throw new Error(await res.text());
    }

    return res.json();
  },

  // Obtener los canjes del usuario
  misCanjes: async (usuarioId) => {
    const res = await fetch(`${BASE}/mis-canjes?usuarioId=${usuarioId}`);
    return res.json();
  },
};

export default userCanjeService;
