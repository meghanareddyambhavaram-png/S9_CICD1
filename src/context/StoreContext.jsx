    import { createContext, useState } from "react";
import products from "../data/products";

export const StoreContext = createContext();

export const StoreProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);

  const addToCart = (product) => {
    setCart(prev => [...prev, product]);
  };

  const removeFromCart = (index) => {
    setCart(prev => prev.filter((_, i) => i !== index));
  };

  const placeOrder = () => {
    if (cart.length === 0) return;
    setOrders(prev => [...prev, { id: Date.now(), items: cart }]);
    setCart([]);
  };

  return (
    <StoreContext.Provider
      value={{ products, cart, orders, addToCart, removeFromCart, placeOrder }}
    >
      {children}
    </StoreContext.Provider>
  );
};