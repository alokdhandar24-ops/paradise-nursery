import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';

export default function CartItem({ onContinue, onHome }) {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <main className="cart-page">
      <header className="shop-header">
        <button className="brand-button" onClick={onHome}>❧ Paradise Nursery</button>
        <span className="cart-heading">Shopping Cart</span>
      </header>
      <section className="cart-content">
        <button className="text-button" onClick={onContinue}>← Continue Shopping</button>
        <h1>Your Shopping Cart</h1>
        {items.length === 0 ? (
          <div className="empty-cart">
            <div className="empty-icon">🪴</div>
            <h2>Your cart is empty</h2>
            <p>Find a plant you love and it will appear here.</p>
            <button className="primary-button" onClick={onContinue}>Browse Plants</button>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-list">
              {items.map((item) => (
                <article className="cart-row" key={item.id}>
                  <img src={item.image} alt={item.name} />
                  <div className="cart-product">
                    <h3>{item.name}</h3>
                    <p>${item.price.toFixed(2)} each</p>
                    <button className="remove-button" onClick={() => dispatch(removeItem(item.id))}>Remove</button>
                  </div>
                  <div className="quantity-control">
                    <button aria-label={`Decrease ${item.name} quantity`} onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}>−</button>
                    <span>{item.quantity}</span>
                    <button aria-label={`Increase ${item.name} quantity`} onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}>+</button>
                  </div>
                  <strong className="line-total">${(item.price * item.quantity).toFixed(2)}</strong>
                </article>
              ))}
            </div>
            <aside className="order-summary">
              <h2>Order Summary</h2>
              <p><span>Total items</span><strong>{totalItems}</strong></p>
              <p><span>Subtotal</span><strong>${subtotal.toFixed(2)}</strong></p>
              <p className="shipping-note">Shipping and taxes calculated at checkout.</p>
              <button className="primary-button checkout-button" onClick={() => window.alert('Thank you for shopping at Paradise Nursery!')}>Checkout</button>
              <button className="outline-button" onClick={onContinue}>Continue Shopping</button>
            </aside>
          </div>
        )}
      </section>
    </main>
  );
}
