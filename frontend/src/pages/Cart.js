import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Alert } from '../components/Common';

const Cart = () => {
  const { items, dispatch, itemsPrice, shippingPrice, taxPrice, totalPrice } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const updateQty = (id, qty) => {
    if (qty < 1) dispatch({ type: 'REMOVE_ITEM', payload: id });
    else dispatch({ type: 'UPDATE_QTY', payload: { id, qty } });
  };

  const checkout = () => {
    if (!user) navigate('/login');
    else navigate('/checkout/shipping');
  };

  if (items.length === 0) return (
    <div className="container page" style={{ textAlign: 'center', paddingTop: '80px' }}>
      <i className="fas fa-shopping-cart" style={{ fontSize: '4rem', color: '#cbd5e1', marginBottom: '20px' }}></i>
      <h2 style={{ marginBottom: '12px' }}>Your cart is empty</h2>
      <p style={{ color: '#64748b', marginBottom: '24px' }}>Add some products to get started!</p>
      <Link to="/" className="btn btn-primary"><i className="fas fa-shopping-bag"></i> Continue Shopping</Link>
    </div>
  );

  return (
    <div className="container page">
      <h1 className="page-title"><i className="fas fa-shopping-cart"></i> Shopping Cart ({items.length} items)</h1>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '24px' }}>
        <div className="card">
          {items.map(item => (
            <div key={item._id} className="cart-item">
              <img src={item.image} alt={item.name} />
              <div className="cart-item-info">
                <Link to={`/product/${item._id}`} className="cart-item-name">{item.name}</Link>
                <div className="cart-item-price">${item.price.toFixed(2)} each</div>
              </div>
              <div className="qty-control">
                <button className="qty-btn" onClick={() => updateQty(item._id, item.qty - 1)}>
                  <i className="fas fa-minus"></i>
                </button>
                <span style={{ fontWeight: '600', minWidth: '24px', textAlign: 'center' }}>{item.qty}</span>
                <button className="qty-btn" onClick={() => updateQty(item._id, item.qty + 1)}
                  disabled={item.qty >= item.countInStock}>
                  <i className="fas fa-plus"></i>
                </button>
              </div>
              <div style={{ fontWeight: '700', color: '#2563eb', minWidth: '70px', textAlign: 'right' }}>
                ${(item.price * item.qty).toFixed(2)}
              </div>
              <button className="btn btn-danger btn-sm" onClick={() => dispatch({ type: 'REMOVE_ITEM', payload: item._id })}>
                <i className="fas fa-trash"></i>
              </button>
            </div>
          ))}
        </div>

        <div className="order-summary">
          <h3 style={{ marginBottom: '16px' }}>Order Summary</h3>
          <div className="summary-row"><span>Subtotal</span><span>${itemsPrice.toFixed(2)}</span></div>
          <div className="summary-row"><span>Shipping</span><span>{shippingPrice === 0 ? 'FREE' : `$${shippingPrice}`}</span></div>
          <div className="summary-row"><span>Tax (10%)</span><span>${taxPrice}</span></div>
          <div className="summary-row total"><span>Total</span><span>${totalPrice}</span></div>
          {shippingPrice === 0 && <Alert type="success" style={{ marginTop: '8px' }}>Free shipping applied!</Alert>}
          <button className="btn btn-primary btn-block" style={{ marginTop: '16px', padding: '14px' }} onClick={checkout}>
            <i className="fas fa-lock"></i> Proceed to Checkout
          </button>
          <Link to="/" className="btn btn-outline btn-block" style={{ marginTop: '10px' }}>
            <i className="fas fa-arrow-left"></i> Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;
