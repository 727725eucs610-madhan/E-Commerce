import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { orderAPI } from '../api';
import { Spinner, Alert, OrderStatusBadge } from '../components/Common';

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    orderAPI.getMyOrders()
      .then(({ data }) => setOrders(data))
      .catch(() => setError('Failed to load orders'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner />;

  return (
    <div className="container page">
      <h1 className="page-title"><i className="fas fa-box"></i> My Orders</h1>
      {error && <Alert>{error}</Alert>}
      {orders.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px' }}>
          <i className="fas fa-box-open" style={{ fontSize: '3rem', color: '#cbd5e1', marginBottom: '16px' }}></i>
          <h3>No orders yet</h3>
          <p style={{ color: '#64748b', marginBottom: '20px' }}>Start shopping to see your orders here!</p>
          <Link to="/" className="btn btn-primary"><i className="fas fa-shopping-bag"></i> Shop Now</Link>
        </div>
      ) : (
        <div className="card">
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Date</th>
                  <th>Total</th>
                  <th>Payment</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(order => (
                  <tr key={order._id}>
                    <td><code>#{order._id.slice(-8).toUpperCase()}</code></td>
                    <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                    <td><strong>${order.totalPrice.toFixed(2)}</strong></td>
                    <td>
                      {order.isPaid
                        ? <span className="badge badge-success"><i className="fas fa-check"></i> Paid</span>
                        : <span className="badge badge-danger">Unpaid</span>}
                    </td>
                    <td><OrderStatusBadge status={order.status} /></td>
                    <td>
                      <Link to={`/order/${order._id}`} className="btn btn-primary btn-sm">
                        <i className="fas fa-eye"></i> View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyOrders;
