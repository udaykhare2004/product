export default function Pagination({ total, perPage, current, onChange }) {
  const pages = Math.ceil(total / perPage);
  return (
    <div className="pagination">
      {Array.from({ length: pages }).map((_, i) => (
        <button
          key={i}
          className={current === i + 1 ? "active" : ""}
          onClick={() => onChange(i + 1)}
        >
          {i + 1}
        </button>
      ))}
    </div>
  );
}
