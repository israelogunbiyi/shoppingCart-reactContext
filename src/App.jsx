import ProductsProvider from "./components/ProductsContext.jsx";
import Home from "./components/Home";
import Cart from "./components/Cart";
import "./App.css";

function App() {
  return (
    <ProductsProvider>
      <div className="app-shell">
        <header className="app-header">
          <div>
            <h1>Shopping Cart</h1>
            <p>Discover great products and manage your cart in style.</p>
          </div>
        </header>

        <main className="app-content">
          <Home />
          <Cart />
        </main>
      </div>
    </ProductsProvider>
  );
}

export default App;
