import { ProductsContext } from "../products/ProductsContext.js";
import { useContext } from "react";
import "../styles/Home.css";

function Home() {
  const { products, addToCart } = useContext(ProductsContext);
  console.log(products)
  return (
    <div className="product-flex">
      {products.map((product) => (
        <div key={product.id} className="product-container">
          <img
            src={product.image} 
            alt={product.product_name}
            width={200}
            height={200}
          />
          <h3>{product.product_name}</h3>
          <p>{product.category}</p>
          <p>${(product.price * 0.01).toFixed(2)}</p>
          <button onClick={() => addToCart(product)}>Add to cart</button>
        </div>
      ))}
    </div>
  );
}

export default Home;
