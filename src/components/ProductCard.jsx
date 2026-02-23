import { useContext } from "react";
import { StoreContext } from "../context/StoreContext";

export default function ProductCard({ product }) {
  const { addToCart } = useContext(StoreContext);

  const fallback =
    "https://via.placeholder.com/300x300?text=Product+Image";

  return (
    <div className="card">
      <img
        src={product.image}
        alt={product.name}
        onError={(e) => (e.target.src = fallback)}
      />

      <h3>{product.name}</h3>
      <p>₹{product.price}</p>
      <p style={{ color: "#666" }}>{product.category}</p>

      <button onClick={() => addToCart(product)}>
        Add To Cart
      </button>
    </div>
  );
}