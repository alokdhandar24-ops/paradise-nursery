import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';

const plants = [
  { id: 1, name: 'Snake Plant', category: 'Air Purifying Plants', price: 18, image: 'https://images.unsplash.com/photo-1593482892290-f54927ae2b?auto=format&fit=crop&w=700&q=80', description: 'A hardy, low-maintenance plant with upright leaves.' },
  { id: 2, name: 'Peace Lily', category: 'Air Purifying Plants', price: 22, image: 'https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?auto=format&fit=crop&w=700&q=80', description: 'Elegant green leaves and graceful white blooms.' },
  { id: 3, name: 'Spider Plant', category: 'Air Purifying Plants', price: 15, image: 'https://images.unsplash.com/photo-1572688484438-313a6e50c333?auto=format&fit=crop&w=700&q=80', description: 'An easy-care favourite with arching striped leaves.' },
  { id: 4, name: 'Monstera', category: 'Decorative Foliage', price: 28, image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=700&q=80', description: 'Bold, tropical leaves make a beautiful statement.' },
  { id: 5, name: 'Pothos', category: 'Decorative Foliage', price: 16, image: 'https://images.unsplash.com/photo-1600411832986-5a4476b64a1f?auto=format&fit=crop&w=700&q=80', description: 'Trailing heart-shaped leaves for shelves and corners.' },
  { id: 6, name: 'ZZ Plant', category: 'Decorative Foliage', price: 24, image: 'https://images.unsplash.com/photo-1632207691143-643e2f7f7c20?auto=format&fit=crop&w=700&q=80', description: 'Glossy leaves and excellent drought tolerance.' }
];

export default function ProductList({ onCart, onHome, onAbout }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const count = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const categories = [...new Set(plants.map((plant) => plant.category))];

  return (
    <main className="shop-page">
      <header className="shop-header">
        <button className="brand-button" onClick={onHome}>❧ Paradise Nursery</button>
        <div className="nav-actions">
          <button className="nav-link" onClick={onAbout}>About Us</button>
          <button className="cart-nav" onClick={onCart}>🛒 Cart ({count})</button>
        </div>
      </header>
      <section className="shop-intro">
        <p className="eyebrow">FIND YOUR GREEN</p>
        <h1>Our Plants</h1>
        <p>Thoughtfully chosen plants to bring your space to life.</p>
      </section>
      {categories.map((category) => (
        <section className="plant-category" key={category}>
          <h2>{category}</h2>
          <div className="plant-grid">
            {plants.filter((plant) => plant.category === category).map((plant) => {
              const inCart = cartItems.some((item) => item.id === plant.id);
              return (
                <article className="plant-card" key={plant.id}>
                  <img src={plant.image} alt={plant.name} />
                  <div className="plant-info">
                    <h3>{plant.name}</h3>
                    <p>{plant.description}</p>
                    <div className="plant-buy-row">
                      <strong>${plant.price.toFixed(2)}</strong>
                      <button className="small-primary" disabled={inCart} onClick={() => dispatch(addItem(plant))}>
                        {inCart ? 'Added to Cart' : 'Add to Cart'}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </main>
  );
}
