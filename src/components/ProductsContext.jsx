import { useState } from "react";
import { ProductsContext } from "../products/ProductsContext.js";
import initialProducts from "../products/products.js";

function ProductsProvider({ children }) {
  const [products] = useState(initialProducts);
  const [cartItem, setCartItem] = useState([]);

  function addToCart(p) {
    setCartItem((prev) => {
      const existingItem = prev.find((item) => item.id === p.id);
      if (existingItem) {
        return prev.map((item) =>
          item.id === p.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }

      return [...prev, { ...p, quantity: 1 }];
    });
  }

  const removeFromCart = (id) => {
    setCartItem((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <ProductsContext.Provider
      value={{ products, addToCart, cartItem, removeFromCart }}
    >
      {children}
    </ProductsContext.Provider>
  );
}

export default ProductsProvider;
