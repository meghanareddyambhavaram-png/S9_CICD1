import { useContext } from "react";
import { StoreContext } from "../context/StoreContext";

export default function Orders() {
  const { orders } = useContext(StoreContext);

  return (
    <div className="page">
      <h2>Orders</h2>

      {orders.map(o => (
        <div key={o.id} className="order">
          {o.items.map((item, i) => (
            <div key={i}>
              {item.name} — ₹{item.price}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}