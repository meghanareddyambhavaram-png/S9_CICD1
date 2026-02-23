import { useState } from "react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Categories() {
  const categories = [...new Set(products.map(p => p.category))];
  const [selected, setSelected] = useState(categories[0]);

  const filtered = products.filter(p => p.category === selected);

  return (
    <div className="container">
      <h2>Shop by Category</h2>

      {/* Category Buttons */}
      <div style={{ marginBottom: "20px" }}>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelected(cat)}
            style={{
              marginRight: "10px",
              marginBottom: "10px",
              padding: "10px 16px",
              borderRadius: "20px",
              border: "none",
              cursor: "pointer",
              background: selected === cat ? "#4f46e5" : "#e5e7eb",
              color: selected === cat ? "white" : "#111"
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="grid">
        {filtered.map(p => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}