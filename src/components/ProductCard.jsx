export default function ProductCard({ product, onEdit }) {
  return (
    <div className="card">
      <h3>{product.name}</h3>

      <p>
        <span className="label">Category:</span> {product.category}
      </p>
      <p>
        <span className="label">Price:</span> ₹{product.price}
      </p>
      <p>
        <span className="label">Stock:</span> {product.stock || 0}
      </p>

      {product.description && (
        <p className="description">{product.description}</p>
      )}

      <button onClick={() => onEdit(product)}>Edit</button>
    </div>
  );
}
