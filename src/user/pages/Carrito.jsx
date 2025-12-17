import React, { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";

export default function Carrito() {
  const { cart, addItem, removeItem, updateQty, clearCart, total } = useCart();

  // Estado para productos obtenidos del backend
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);

  // Llamado al backend
  useEffect(() => {
    const cargarProductos = async () => {
      try {
        const res = await fetch(
          "https://levelup-funcional.onrender.com/api/productos"
        );
        const data = await res.json();
        setProductos(data);
      } catch (error) {
        console.error("Error cargando productos:", error);
      } finally {
        setCargando(false);
      }
    };

    cargarProductos();
  }, []);

  return (
    <div className="container py-4">
      <h1 className="text-center mb-4">LEVEL-UP</h1>

      {/* LOADING */}
      {cargando && <p className="text-center">Cargando productos...</p>}

      {/* LISTADO DE PRODUCTOS */}
      <div className="row g-3">
        {productos.slice(0, 3).map((p) => (
          <div className="col-md-4" key={p.idProducto}>
            <div className="card shadow-sm">
              <img
                src={p.imagenUrl || "/assets/default.jpg"}
                className="card-img-top"
                alt={p.nombre}
              />

              <div className="card-body text-center">
                <h5 className="card-title">{p.nombre}</h5>

                <p className="card-text">
                  Precio: ${p.precio.toLocaleString("es-CL")}
                </p>

                <button
                  className="btn btn-primary"
                  onClick={() =>
                    addItem({
                      id: p.idProducto,
                      nombre: p.nombre,
                      precio: p.precio,
                      img: p.imagenUrl,
                      qty: 1,
                    })
                  }
                >
                  Agregar al carrito
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CARRITO */}
      <div className="card mt-5 shadow border-0">
        <div className="card-body">
          <h2 className="card-title mb-4 fw-bold">🛒 Carrito de Compras</h2>

          {cart.length === 0 ? (
            <p className="text-center text-muted py-4 fs-5">
              Tu carrito está vacío 😢
            </p>
          ) : (
            <div className="table-responsive">
              <table className="table align-middle">
                <thead className="bg-light">
                  <tr>
                    <th className="py-3">Producto</th>
                    <th className="py-3 text-center">Precio</th>
                    <th className="py-3 text-center">Cantidad</th>
                    <th className="py-3 text-center">Subtotal</th>
                    <th className="py-3 text-center">Acciones</th>
                  </tr>
                </thead>

                <tbody>
                  {cart.map((p) => (
                    <tr key={p.id} className="border-bottom">
                      {/* Producto + Imagen */}
                      <td className="d-flex align-items-center gap-3">
                        <img
                          src={p.img || "/assets/default.jpg"}
                          alt={p.nombre}
                          style={{
                            width: "60px",
                            height: "60px",
                            objectFit: "cover",
                            borderRadius: "8px",
                          }}
                        />
                        <div className="producto-info">
                          <span className="producto-nombre">{p.nombre}</span>
                        </div>
                      </td>

                      {/* Precio */}
                      <td className="text-center fw-semibold">
                        ${p.precio.toLocaleString("es-CL")}
                      </td>

                      {/* Cantidad */}
                      <td className="text-center">
                        <input
                          type="number"
                          value={p.qty}
                          min="1"
                          className="form-control text-center"
                          style={{ width: "70px", margin: "0 auto" }}
                          onChange={(e) =>
                            updateQty(
                              p.id,
                              Math.max(1, parseInt(e.target.value || "1"))
                            )
                          }
                        />
                      </td>

                      {/* Subtotal */}
                      <td className="text-center fw-bold text-primary">
                        ${(p.precio * p.qty).toLocaleString("es-CL")}
                      </td>

                      {/* Acciones */}
                      <td className="text-center">
                        <button
                          className="btn btn-outline-danger btn-sm"
                          onClick={() => removeItem(p.id)}
                        >
                          <i className="bi bi-trash"></i> Eliminar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Total */}
          <h3 className="text-end mt-4 fw-bold">
            Total:{" "}
            <span className="text-success">
              ${total.toLocaleString("es-CL")}
            </span>
          </h3>

          {/* Botones */}
          <div className="text-end mt-3">
            <button
              className="btn btn-outline-danger me-2"
              onClick={() => clearCart()}
            >
              Vaciar carrito
            </button>

            <button className="btn btn-success px-4">Finalizar compra</button>
          </div>
        </div>
      </div>
    </div>
  );
}
