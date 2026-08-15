import { useContext } from "react";
import { ProductsContext } from "../products/ProductsContext.js";
import "../styles/Cart.css";

function Cart() {
  const { cartItem, removeFromCart } = useContext(ProductsContext);
  console.log(cartItem)
  const totalPrice = cartItem.reduce((total, item) => {
    const quantity = item.quantity || 1;
    return total + item.price * 0.01 * quantity;
  }, 0);
 
  return (
    <section className="cart-container">
      <div className="cart-header">
        <h2>Your Cart</h2>
        <p>
          {cartItem.length === 0
            ? "Cart is empty. Kindly add some products."
            : `${cartItem.length} item(s) in cart`}
        </p>
      </div>

      <div className="cart-items">
        {cartItem.length === 0 && (
          <div className="cart-empty">
            Add products from the store to see them here.
          </div>
        )}

        {cartItem.map((item) => (
          <article key={item.id} className="cart-card">
            <img
              src={item.image}
              alt={item.product_name}
              width={200}
              height={200}
            />
            <div className="cart-details">
              <h3>{item.product_name}</h3>
              <p>{item.category}</p>
              <p>Price: ${(item.price * 0.01).toFixed(2)}</p>
              <p>Quantity: {item.quantity || 1}</p>
              <button
                className="button button-secondary"
                onClick={() => removeFromCart(item.id)}
              >
                Remove from cart
              </button>
            </div>
          </article>
        ))}
      </div>

      <div className="cart-summary">
        <p>You have ({cartItem.length}) item(s) in your cart</p>
        <p className="cart-total">Total price: ${totalPrice.toFixed(2)}</p>
      </div>
    </section>
  );
}

export default Cart;
