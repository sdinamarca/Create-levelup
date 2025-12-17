import React, { useEffect, useState } from "react";
import adminService from "../services/AdminService";
import AdminLayout from "../layout/AdminLayout";

export default function Products() {
  const [productos, setProductos] = useState([]);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({
    nombre: "",
    puntosNecesarios: 0,
    precioReferencia: "",
    descripcion: "",
    precio: 0,
    stock: 0,
    imagenUrl: "",
    categoria: "",
  });

  const [editId, setEditId] = useState(null);

  useEffect(() => {
    cargarProductos();
  }, []);

  const cargarProductos = async () => {
    const data = await adminService.getProductos();
    setProductos(data);
  };

  const abrirModalNuevo = () => {
    setForm({
      nombre: "",
      puntosNecesarios: 0,
      precioReferencia: "",
      descripcion: "",
      precio: 0,
      stock: 0,
      imagenUrl: "",
      categoria: "",
    });
    setEditId(null);
    setModal(true);
  };
  const abrirModalEditar = (prod) => {
    setForm({ ...prod }); // ← NO usar el objeto original
    setEditId(prod.idProducto);
    setModal(true);
  };

  const guardarProducto = async () => {
    let body = { ...form };

    // Convertir números
    body.precio = Number(body.precio);
    body.stock = Number(body.stock);
    body.puntosNecesarios = body.puntosNecesarios
      ? Number(body.puntosNecesarios)
      : 0;

    // ELIMINAR FIELDS NULL para no pisar datos
    Object.keys(body).forEach((key) => {
      if (body[key] === null || body[key] === "") {
        delete body[key];
      }
    });

    console.log("BODY FINAL →", body);

    try {
      if (editId === null) {
        await adminService.crearProducto(body);
      } else {
        await adminService.actualizarProducto(editId, body);
      }

      setModal(false);
      cargarProductos();
    } catch (err) {
      console.error("ERROR AL GUARDAR:", err);
    }
  };

  const eliminarProducto = async (id) => {
    await adminService.eliminarProducto(id);
    cargarProductos();
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <AdminLayout>
      <div className="container py-4">
        <h2 className="mb-4">Productos</h2>

        <button className="btn btn-success mb-3" onClick={abrirModalNuevo}>
          + Nuevo Producto
        </button>

        <table className="table table-striped">
          <thead className="table-dark">
            <tr>
              <th>Nombre</th>
              <th>Puntos</th>
              <th>Precio</th>
              <th>Stock</th>
              <th>Categoría</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {productos.map((p) => (
              <tr key={p.idProducto}>
                <td style={{ color: "Black" }}>{p.nombre}</td>
                <td style={{ color: "Black" }}>{p.puntosNecesarios}</td>
                <td style={{ color: "Black" }}>${p.precio}</td>
                <td style={{ color: "Black" }}>{p.stock}</td>
                <td style={{ color: "Black" }}>{p.categoria}</td>
                <td>
                  <button
                    className="btn btn-sm btn-primary me-2"
                    onClick={() => abrirModalEditar(p)}
                  >
                    Editar
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => eliminarProducto(p.idProducto)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Modal */}
        {modal && (
          <>
            <div className="modal-backdrop show" style={{ opacity: 0.6 }}></div>

            <div className="modal d-block">
              <div className="modal-dialog modal-lg">
                <div className="modal-content p-4">
                  <h4>{editId ? "Editar Producto" : "Nuevo Producto"}</h4>

                  <div className="row mt-3">
                    {Object.keys(form).map((key) => (
                      <div className="col-md-6 mb-3" key={key}>
                        <label
                          className="form-label"
                          style={{ color: "black" }}
                        >
                          {key.charAt(0).toUpperCase() + key.slice(1)}
                        </label>
                        <input
                          name={key}
                          className="form-control"
                          value={form[key]}
                          onChange={handleChange}
                        />
                      </div>
                    ))}
                  </div>

                  <div className="d-flex justify-content-end gap-2">
                    <button
                      className="btn btn-secondary"
                      onClick={() => setModal(false)}
                    >
                      Cancelar
                    </button>
                    <button
                      className="btn btn-success"
                      onClick={guardarProducto}
                    >
                      Guardar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </AdminLayout>
  );
}
