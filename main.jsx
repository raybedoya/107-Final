import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './App.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);

import React from 'react';
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import CatalogPage from './pages/CatalogPage';
import './App.css';

function App() {
  return (
    <div className="app">
      <NavBar />
      <main className="main-content">
        <CatalogPage />
      </main>
      <Footer />
    </div>
  );
}

export default App;

import React from 'react';

function NavBar() {
  return (
    <nav className="navbar">
      <h1>React Online Store</h1>
    </nav>
  );
}

export default NavBar;

import React from 'react';

function Footer() {
  return (
    <footer className="footer">
      <p>© 2025 React Online Store. All rights reserved.</p>
    </footer>
  );
}

export default Footer;

import React, { useState } from 'react';

function QuantityPicker({ onChange }) {
  const [quantity, setQuantity] = useState(1);

  const handleDecrease = () => {
    if (quantity > 1) {
      const newValue = quantity - 1;
      setQuantity(newValue);
      onChange(newValue);
    }
  };

  const handleIncrease = () => {
    const newValue = quantity + 1;
    setQuantity(newValue);
    onChange(newValue);
  };

  return (
    <div className="quantity-picker">
      <button onClick={handleDecrease}>-</button>
      <span>{quantity}</span>
      <button onClick={handleIncrease}>+</button>
    </div>
  );
}

export default QuantityPicker;

import React, { useState } from 'react';
import QuantityPicker from './QuantityPicker';

function Product({ product }) {
  const [quantity, setQuantity] = useState(1);

  const totalPrice = (product.price * quantity).toFixed(2);

  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} />
      <h3>{product.title}</h3>
      <p>${product.price.toFixed(2)} each</p>
      <QuantityPicker onChange={setQuantity} />
      <p className="total">Total: ${totalPrice}</p>
    </div>
  );
}

export default Product;

import React, { useEffect, useState } from 'react';
import Product from '../components/Product';
import catalogService from '../services/catalogService';

function CatalogPage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const data = catalogService.getCatalog();
    setProducts(data);
  }, []);

  return (
    <div className="catalog-page">
      <h2>Our Products</h2>
      <div className="product-grid">
        {products.map(product => (
          <Product key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default CatalogPage;

const catalog = [
  {
    id: 1,
    title: "Wireless Headphones",
    price: 59.99,
    image: "https://via.placeholder.com/150"
  },
  {
    id: 2,
    title: "Smart Watch",
    price: 129.99,
    image: "https://via.placeholder.com/150"
  },
  {
    id: 3,
    title: "Bluetooth Speaker",
    price: 39.99,
    image: "https://via.placeholder.com/150"
  },
  {
    id: 4,
    title: "Gaming Mouse",
    price: 49.99,
    image: "https://via.placeholder.com/150"
  }
];

const getCatalog = () => catalog;

export default { getCatalog };
