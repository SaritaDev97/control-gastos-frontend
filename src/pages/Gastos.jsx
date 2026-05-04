import { useState, useEffect } from "react";
import API from "../services/api";

function Gastos() {
  const [gastos, setGastos] = useState([]);
  const [descripcion, setDescripcion] = useState("");
  const [monto, setMonto] = useState("");

  useEffect(() => {
    obtenerGastos();
  }, []);

  const obtenerGastos = async () => {
    try {
      const res = await API.get("/gastos");
      setGastos(res.data.reverse());
    } catch (error) {
      console.error("Error al obtener gastos", error);
    }
  };

  const agregarGasto = async (e) => {
    e.preventDefault();

    if (!descripcion || !monto) {
      alert("Completa todos los campos");
      return;
    }

    if (isNaN(monto)) {
      alert("El monto debe ser un número");
      return;
    }

    try {
      await API.post("/gastos", {
        descripcion,
        monto: Number(monto)
      });

      setDescripcion("");
      setMonto("");

      obtenerGastos();
    } catch (error) {
      console.error("Error al agregar gasto", error);
    }
  };

  const eliminarGasto = async (id) => {
    if (!confirm("¿Eliminar gasto?")) return;

    try {
      await API.delete(`/gastos/${id}`);
      obtenerGastos();
    } catch (error) {
      console.error("Error al eliminar", error);
    }
  };

  const total = gastos
    .reduce((acc, g) => acc + Number(g.monto), 0)
    .toFixed(2);

  // AGRUPAR POR MES
  const gastosPorMes = gastos.reduce((acc, g) => {
    const fecha = g.fecha ? new Date(g.fecha) : new Date();
    
    const mes = fecha.toLocaleString("es-ES", {
      month: "long",
      year: "numeric"
    });

    if (!acc[mes]) acc[mes] = [];
    acc[mes].push(g);

    return acc;
  }, {});

  return (
    <div className="container">
      <h2>Mis Gastos 💸</h2>

      {/* FORMULARIO */}
      <div className="section">
        <h3>Agregar Gasto</h3>

        <form className="form-grid" onSubmit={agregarGasto}>
          <input
            placeholder="Descripción"
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
          />

          <input
            type="number"
            placeholder="Monto"
            value={monto}
            onChange={(e) => setMonto(e.target.value)}
          />

          <button type="submit">Agregar</button>
        </form>
      </div>

      {/* RESUMEN */}
      <div className="section">
        <h3>Total: ${total}</h3>

        {gastos.length === 0 && <p>No hay gastos aún</p>}

        {/* LISTA POR MES */}
        {Object.keys(gastosPorMes).map((mes) => (
          <div key={mes} className="section">
            <h3>{mes}</h3>

            <ul>
              {gastosPorMes[mes].map((g) => (
                <li key={g.id}>
                  <span>
                    {g.descripcion} - ${Number(g.monto).toFixed(2)}
                  </span>

                  <button onClick={() => eliminarGasto(g.id)}>
                    Eliminar
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Gastos;