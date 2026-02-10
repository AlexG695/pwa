import { useEffect, useState } from "react";
import GastoForm from "./components/GastoForm.jsx";
import GastoList from "./components/GastoList.jsx";

function App() {
  const [gastos, setGastos] = useState([]);

  useEffect(() => {
    const guardados = localStorage.getItem("gastos");
    if (guardados) {
      setGastos(JSON.parse(guardados));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("gastos", JSON.stringify(gastos));
  }, [gastos]);

  const agregarGasto = (gasto) => {
    setGastos([...gastos, { id: Date.now(), ...gasto }]);
  };

  const eliminarGasto = (id) => {
    setGastos(gastos.filter((g) => g.id !== id));
  };

  const limpiarGastos = () => {
    if (window.confirm("¿Seguro que quieres borrar todos los gastos?")) {
      setGastos([]);
    }
  };

  const total = gastos.reduce((acc, g) => acc + Number(g.monto || 0), 0);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Control de gastos diarios</h1>
        <p className="app-subtitle">
          Agrega tus gastos y revisa el total del día.
        </p>
      </header>

      <main>
        <section className="card">
          <GastoForm onAdd={agregarGasto} />
        </section>

        <section className="card">
          <div className="total-row">
            <span>Total del día:</span>
            <span className="total-amount">${total.toFixed(2)}</span>
          </div>
          <button className="btn-secondary" onClick={limpiarGastos}>
            Limpiar todos
          </button>
        </section>

        <section className="card">
          <h2>Gastos registrados</h2>
          {gastos.length === 0 ? (
            <p className="empty-text">Aún no has agregado gastos.</p>
          ) : (
            <GastoList gastos={gastos} onDelete={eliminarGasto} />
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
