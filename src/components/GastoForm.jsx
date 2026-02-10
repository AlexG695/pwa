import { useState } from "react";

function GastoForm({ onAdd }) {
  const [monto, setMonto] = useState("");
  const [categoria, setCategoria] = useState("Comida");
  const [nota, setNota] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!monto || Number(monto) <= 0) {
      alert("Ingresa un monto válido.");
      return;
    }

    onAdd({
      monto,
      categoria,
      nota,
      fecha: new Date().toLocaleDateString(),
    });

    setMonto("");
    setNota("");
  };

  return (
    <form onSubmit={handleSubmit} className="gasto-form">
      <label className="field">
        <span>Monto</span>
        <input
          type="number"
          min="0"
          step="0.01"
          value={monto}
          onChange={(e) => setMonto(e.target.value)}
          placeholder="Ej. 150.50"
          required
        />
      </label>

      <label className="field">
        <span>Categoría</span>
        <select
          value={categoria}
          onChange={(e) => setCategoria(e.target.value)}
        >
          <option>Comida</option>
          <option>Transporte</option>
          <option>Entretenimiento</option>
          <option>Otros</option>
        </select>
      </label>

      <label className="field">
        <span>Nota (opcional)</span>
        <input
          type="text"
          value={nota}
          onChange={(e) => setNota(e.target.value)}
          placeholder="Ej. tacos, Uber, cine..."
        />
      </label>

      <button type="submit" className="btn-primary">
        Agregar gasto
      </button>
    </form>
  );
}

export default GastoForm;
