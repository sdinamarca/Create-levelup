export function useAuth() {
  const token = localStorage.getItem("token");
  let usuario = null;

  try {
    const raw = localStorage.getItem("usuario");

    // Si existe y no está vacío
    if (raw && raw !== "undefined" && raw !== "null" && raw.trim() !== "") {
      usuario = JSON.parse(raw);
    }
  } catch (err) {
    console.error("JSON inválido en localStorage.usuario:", err);
    usuario = null;
  }

  return {
    token,
    usuario,
    isLogged: !!token && !!usuario,
  };
}
