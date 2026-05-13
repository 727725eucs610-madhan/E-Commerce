import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const CheckoutSteps = ({ step }) => (
  <div className="checkout-steps">
    {['Shipping', 'Payment', 'Review'].map((s, i) => (
      <React.Fragment key={s}>
        {i > 0 && <div className={`step-line ${step > i ? 'done' : ''}`}></div>}
        <div className={`step ${step === i + 1 ? 'active' : step > i + 1 ? 'done' : ''}`}>
          <div className="step-num">{step > i + 1 ? <i className="fas fa-check"></i> : i + 1}</div>
          {s}
        </div>
      </React.Fragment>
    ))}
  </div>
);

export const Shipping = () => {
  const { shippingAddress, dispatch } = useCart();
  const [form, setForm] = useState({
    address: shippingAddress.address || '',
    city: shippingAddress.city || '',
    postalCode: shippingAddress.postalCode || '',
    country: shippingAddress.country || '',
  });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch({ type: 'SET_SHIPPING', payload: form });
    navigate('/checkout/payment');
  };

  return (
    <div className="container page" style={{ maxWidth: '600px' }}>
      <CheckoutSteps step={1} />
      <div className="card" style={{ padding: '32px' }}>
        <h2 style={{ marginBottom: '24px' }}><i className="fas fa-map-marker-alt"></i> Shipping Address</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Street Address</label>
            <input className="form-control" placeholder="123 Main St" value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })} required />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label className="form-label">City</label>
              <input className="form-control" placeholder="New York" value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })} required />
            </div>
            <div className="form-group">
              <label className="form-label">Postal Code</label>
              <input className="form-control" placeholder="10001" value={form.postalCode}
                onChange={(e) => setForm({ ...form, postalCode: e.target.value })} required />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Country</label>
            <input className="form-control" placeholder="United States" value={form.country}
              onChange={(e) => setForm({ ...form, country: e.target.value })} required />
          </div>
          <button className="btn btn-primary btn-block" type="submit" style={{ padding: '14px' }}>
            Continue to Payment <i className="fas fa-arrow-right"></i>
          </button>
        </form>
      </div>
    </div>
  );
};

export const Payment = () => {
  const { dispatch, paymentMethod } = useCart();
  const [method, setMethod] = useState(paymentMethod);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch({ type: 'SET_PAYMENT', payload: method });
    navigate('/checkout/review');
  };

  const methods = [
    { id: 'PayPal', icon: 'fab fa-paypal', label: 'PayPal' },
    { id: 'Stripe', icon: 'fas fa-credit-card', label: 'Credit / Debit Card' },
    { id: 'COD', icon: 'fas fa-money-bill-wave', label: 'Cash on Delivery' },
  ];

  return (
    <div className="container page" style={{ maxWidth: '600px' }}>
      <CheckoutSteps step={2} />
      <div className="card" style={{ padding: '32px' }}>
        <h2 style={{ marginBottom: '24px' }}><i className="fas fa-credit-card"></i> Payment Method</h2>
        <form onSubmit={handleSubmit}>
          {methods.map(m => (
            <label key={m.id} style={{
              display: 'flex', alignItems: 'center', gap: '12px', padding: '16px',
              border: `2px solid ${method === m.id ? '#2563eb' : '#e2e8f0'}`,
              borderRadius: '10px', marginBottom: '12px', cursor: 'pointer',
              background: method === m.id ? '#eff6ff' : 'white', transition: 'all 0.2s'
            }}>
              <input type="radio" value={m.id} checked={method === m.id}
                onChange={() => setMethod(m.id)} style={{ display: 'none' }} />
              <i className={m.icon} style={{ fontSize: '1.4rem', color: method === m.id ? '#2563eb' : '#94a3b8', width: '28px' }}></i>
              <span style={{ fontWeight: '500' }}>{m.label}</span>
              {method === m.id && <i className="fas fa-check-circle" style={{ marginLeft: 'auto', color: '#2563eb' }}></i>}
            </label>
          ))}
          <button className="btn btn-primary btn-block" type="submit" style={{ padding: '14px', marginTop: '8px' }}>
            Review Order <i className="fas fa-arrow-right"></i>
          </button>
        </form>
      </div>
    </div>
  );
};
