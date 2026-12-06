import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import ProductList from './ProductList';
import CartItem from './CartItem';
import AboutUs from './AboutUs';

export default function App() {
  const [page, setPage] = useState('home');
  const cartCount = useSelector((state) =>
    state.cart.items.reduce((total, item) => total + item.quantity, 0)
  );

  if (page === 'products') {
    return <ProductList onCart={() => setPage('cart')} onHome={() => setPage('home')} onAbout={() => setPage('about')} />;
  }
  if (page === 'cart') {
    return <CartItem onContinue={() => setPage('products')} onHome={() => setPage('home')} />;
  }
  if (page === 'about') {
    return <AboutUs onBack={() => setPage('home')} />;
  }

  return (
    <main className="landing">
      <nav className="landing-nav">
        <span className="brand-mark">❧ Paradise Nursery</span>
        <div className="nav-actions">
          <button className="nav-link" onClick={() => setPage('about')}>About Us</button>
          <button className="nav-link" onClick={() => setPage('products')}>Shop Plants</button>
          <button className="cart-nav" onClick={() => setPage('cart')}>🛒 Cart ({cartCount})</button>
        </div>
      </nav>
      <section className="hero">
        <div className="hero-panel">
          <p className="eyebrow">BRING NATURE HOME</p>
          <h1>Paradise Nursery</h1>
          <p className="hero-copy">
            Discover beautiful indoor plants and create a greener, happier
            space. Find the perfect plant to make your home feel alive.
          </p>
          <button className="primary-button" onClick={() => setPage('products')}>Get Started</button>
          <button className="hero-about" onClick={() => setPage('about')}>Learn about us →</button>
        </div>
      </section>
      <footer className="site-footer">Grow a little happiness every day. · Paradise Nursery</footer>
    </main>
  );
}
