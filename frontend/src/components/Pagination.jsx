export default function Pagination({ page, pageCount, onChange }) {
  if (pageCount <= 1) return null;
  const prev = () => page > 1 && onChange(page - 1);
  const next = () => page < pageCount && onChange(page + 1);
  const nums = [];
  for (let p = Math.max(1, page - 2); p <= Math.min(pageCount, page + 2); p++)
    nums.push(p);
  return (
    <div
      style={{
        display: "flex",
        gap: 8,
        alignItems: "center",
        justifyContent: "flex-end",
        marginTop: 10,
      }}
    >
      <button className="btn" onClick={prev} disabled={page === 1}>
        Anterior
      </button>
      {nums.map((n) => (
        <button
          key={n}
          className="btn"
          onClick={() => onChange(n)}
          style={{ background: n === page ? "#1f2937" : undefined }}
        >
          {n}
        </button>
      ))}
      <button className="btn" onClick={next} disabled={page === pageCount}>
        Próxima
      </button>
    </div>
  );
}
