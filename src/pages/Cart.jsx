import { useContext } from "react";
import { StoreContext } from "../context/StoreContext";

export default function Cart() {
  const { cart, removeFromCart, placeOrder } = useContext(StoreContext);

  const total = cart.reduce((s, p) => s + p.price, 0);

  return (
    <div className="page">
      <h2>Cart</h2>

      {cart.map((p, i) => (
        <div key={i} className="row">
          {p.name} — ₹{p.price}
          <button onClick={() => removeFromCart(i)}>Remove</button>
        </div>
      ))}

      <h3>Total: ₹{total}</h3>
      <button onClick={placeOrder}>Place Order</button>
    </div>
  );
}