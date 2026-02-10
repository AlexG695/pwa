function GastoList({ gastos, onDelete }) {
  return (
    <ul className="gasto-list">
      {gastos.map((g) => (
        <li key={g.id} className="gasto-item">
          <div>
            <span className="gasto-monto">${Number(g.monto).toFixed(2)}</span>
            <span className="gasto-categoria">{g.categoria}</span>
            {g.nota && <p className="gasto-nota">{g.nota}</p>}
            <small className="gasto-fecha">{g.fecha}</small>
          </div>
          <button
            className="btn-delete"
            onClick={() => onDelete(g.id)}
            type="button"
          >
            Borrar
          </button>
        </li>
      ))}
    </ul>
  );
}

export default GastoList;
