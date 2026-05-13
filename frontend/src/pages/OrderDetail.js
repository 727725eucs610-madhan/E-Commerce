import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { orderAPI } from '../api';
import { Spinner, Alert, OrderStatusBadge } from '../components/Common';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';

const STATUSES = ['pending', 'processing', 'shipped', 'delivered'];

const OrderDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchOrder = async () => {
    try {
      const { data } = await orderAPI.getById(id);
      setOrder(data);
    } catch {
      setError('Order not found');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchOrder(); }, [id]);

  const handlePay = async () => {
    try {
      await orderAPI.pay(id);
      toast.success('Payment confirmed!');
      fetchOrder();
    } catch { toast.error('Payment failed'); }
  };

  if (loading) return <Spinner />;
  if (error) return <div className="container"><Alert>{error}</Alert></div>;

  const currentStep = STATUSES.indexOf(order.status);

  return (
    <div className="container page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h1 className="page-title" style={{ margin: 0 }}>Order #{order._id.slice(-8).toUpperCase()}</h1>
        <OrderStatusBadge status={order.status} />
      </div>

      {/* Progress Tracker */}
      <div className="card" style={{ padding: '24px', marginBottom: '20px' }}>
        <h3 style={{ marginBottom: '20px' }}>Order Tracking</h3>
        <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative' }}>
          <div style={{ position: 'absolute', top: '20px', left: '10%', right: '10%', height: '3px', background: '#e2e8f0', zIndex: 0 }}>
            <div style={{ height: '100%', background: '#10b981', width: `${(currentStep / (STATUSES.length - 1)) * 100}%`, transition: 'width 0.5s' }}></div>
          </div>
          {STATUSES.map((s, i) => (
            <div key={s} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 1, flex: 1 }}>
              <div style={{
                width: '40px', height: '40px', borderRadius: '50%',
                background: i <= currentStep ? '#10b981' : '#e2e8f0',
                color: i <= currentStep ? 'white' : '#94a3b8',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1rem', marginBottom: '8px', transition: 'all 0.3s'
              }}>
                <i className={`fas fa-${['clock', 'cog', 'truck', 'check-circle'][i]}`}></i>
              </div>
              <span style={{ fontSize: '0.8rem', fontWeight: i <= currentStep ? '600' : '400', color: i <= currentStep ? '#10b981' : '#94a3b8', textTransform: 'capitalize' }}>{s}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '20px' }}>
        <div>
          <div className="card" style={{ padding: '20px', marginBottom: '16px' }}>
            <h3 style={{ marginBottom: '12px' }}>Shipping Address</h3>
            <p>{order.shippingAddress.address}</p>
            <p>{order.shippingAddress.city}, {order.shippingAddress.postalCode}</p>
            <p>{order.shippingAddress.country}</p>
            {order.isDelivered
              ? <Alert type="success">Delivered on {new Date(order.deliveredAt).toLocaleDateString()}</Alert>
              : <Alert type="info">Not yet delivered</Alert>}
          </div>

          <div className="card" style={{ padding: '20px', marginBottom: '16px' }}>
            <h3 style={{ marginBottom: '12px' }}>Payment</h3>
            <p>Method: <strong>{order.paymentMethod}</strong></p>
            {order.isPaid
              ? <Alert type="success">Paid on {new Date(order.paidAt).toLocaleDateString()}</Alert>
              : <Alert>Not paid</Alert>}
          </div>

          <div className="card" style={{ padding: '20px' }}>
            <h3 style={{ marginBottom: '16px' }}>Order Items</h3>
            {order.orderItems.map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 0', borderBottom: '1px solid #e2e8f0' }}>
                <img src={item.image} alt={item.name} style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '6px' }} />
                <Link to={`/product/${item.product}`} style={{ flex: 1, color: '#2563eb' }}>{item.name}</Link>
                <span>{item.qty} × ${item.price} = <strong>${(item.qty * item.price).toFixed(2)}</strong></span>
              </div>
            ))}
          </div>
        </div>

        <div className="order-summary">
          <h3 style={{ marginBottom: '16px' }}>Summary</h3>
          <div className="summary-row"><span>Items</span><span>${order.itemsPrice.toFixed(2)}</span></div>
          <div className="summary-row"><span>Shipping</span><span>${order.shippingPrice.toFixed(2)}</span></div>
          <div className="summary-row"><span>Tax</span><span>${order.taxPrice.toFixed(2)}</span></div>
          <div className="summary-row total"><span>Total</span><span>${order.totalPrice.toFixed(2)}</span></div>

          {!order.isPaid && user?.role !== 'admin' && (
            <button className="btn btn-success btn-block" style={{ marginTop: '16px' }} onClick={handlePay}>
              <i className="fas fa-credit-card"></i> Mark as Paid
            </button>
          )}
          <Link to="/orders" className="btn btn-outline btn-block" style={{ marginTop: '10px' }}>
            <i className="fas fa-arrow-left"></i> My Orders
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;
