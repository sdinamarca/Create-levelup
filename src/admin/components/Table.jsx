export default function Table({ columns, data }) {
  return (
    <table className="table table-bordered table-striped">
      <thead className="table-dark">
        <tr>
          {columns.map((c) => (
            <th key={c}>{c}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.length ? (
          data.map((row, i) => (
            <tr key={i}>
              {Object.values(row).map((v, idx) => (
                <td key={idx}>{v}</td>
              ))}
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan={columns.length} className="text-center text-secondary">
              Sin registros
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
}
