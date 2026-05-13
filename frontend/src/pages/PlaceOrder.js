import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { orderAPI } from '../api';
import { Alert } from '../components/Common';
import { toast } from 'react-toastify';

const PlaceOrder = () => {
  const { items, shippingAddress, paymentMethod, itemsPrice, shippingPrice, taxPrice, totalPrice, dispatch } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const placeOrder = async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await orderAPI.create({
        orderItems: items.map(i => ({ name: i.name, qty: i.qty, image: i.image, price: i.price, product: i._id })),
        shippingAddress,
        paymentMethod,
        itemsPrice,
        taxPrice,
        shippingPrice,
        totalPrice,
      });
      dispatch({ type: 'CLEAR_CART' });
      toast.success('Order placed successfully!');
      navigate(`/order/${data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container page">
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
        <div className="checkout-steps">
          {['Shipping', 'Payment', 'Review'].map((s, i) => (
            <React.Fragment key={s}>
              {i > 0 && <div className="step-line done"></div>}
              <div className={`step ${i === 2 ? 'active' : 'done'}`}>
                <div className="step-num">{i < 2 ? <i className="fas fa-check"></i> : 3}</div>
                {s}
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>

      {error && <Alert>{error}</Alert>}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '24px' }}>
        <div>
          <div className="card" style={{ padding: '24px', marginBottom: '16px' }}>
            <h3 style={{ marginBottom: '12px' }}><i className="fas fa-map-marker-alt"></i> Shipping</h3>
            <p>{shippingAddress.address}, {shippingAddress.city}, {shippingAddress.postalCode}, {shippingAddress.country}</p>
            <Link to="/checkout/shipping" style={{ color: '#2563eb', fontSize: '0.85rem' }}>Edit</Link>
          </div>
          <div className="card" style={{ padding: '24px', marginBottom: '16px' }}>
            <h3 style={{ marginBottom: '12px' }}><i className="fas fa-credit-card"></i> Payment</h3>
            <p>{paymentMethod}</p>
            <Link to="/checkout/payment" style={{ color: '#2563eb', fontSize: '0.85rem' }}>Edit</Link>
          </div>
          <div className="card" style={{ padding: '24px' }}>
            <h3 style={{ marginBottom: '16px' }}><i className="fas fa-box"></i> Order Items</h3>
            {items.map(item => (
              <div key={item._id} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 0', borderBottom: '1px solid #e2e8f0' }}>
                <img src={item.image} alt={item.name} style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '6px' }} />
                <Link to={`/product/${item._id}`} style={{ flex: 1, color: '#2563eb' }}>{item.name}</Link>
                <span style={{ color: '#64748b' }}>{item.qty} × ${item.price} = <strong>${(item.qty * item.price).toFixed(2)}</strong></span>
              </div>
            ))}
          </div>
        </div>

        <div className="order-summary">
          <h3 style={{ marginBottom: '16px' }}>Order Summary</h3>
          <div className="summary-row"><span>Items</span><span>${itemsPrice.toFixed(2)}</span></div>
          <div className="summary-row"><span>Shipping</span><span>{shippingPrice === 0 ? 'FREE' : `$${shippingPrice}`}</span></div>
          <div className="summary-row"><span>Tax</span><span>${taxPrice}</span></div>
          <div className="summary-row total"><span>Total</span><span>${totalPrice}</span></div>
          <button className="btn btn-success btn-block" style={{ marginTop: '16px', padding: '14px', fontSize: '1rem' }}
            onClick={placeOrder} disabled={loading || items.length === 0}>
            {loading ? <><i className="fas fa-spinner fa-spin"></i> Placing...</> : <><i className="fas fa-check"></i> Place Order</>}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlaceOrder;
