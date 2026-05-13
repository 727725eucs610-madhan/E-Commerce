import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { orderAPI } from '../../api';
import { Spinner, Alert, OrderStatusBadge } from '../../components/Common';
import { toast } from 'react-toastify';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchOrders = () => {
    orderAPI.getAll()
      .then(({ data }) => setOrders(data))
      .catch(() => setError('Failed to load orders'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchOrders(); }, []);

  const handleStatus = async (id, status) => {
    try {
      await orderAPI.updateStatus(id, status);
      toast.success('Order status updated!');
      fetchOrders();
    } catch { toast.error('Failed to update status'); }
  };

  if (loading) return <Spinner />;

  return (
    <div className="container page">
      <h1 className="page-title"><i className="fas fa-shopping-bag"></i> All Orders ({orders.length})</h1>
      {error && <Alert>{error}</Alert>}
      <div className="card">
        <div className="table-wrapper">
          <table>
            <thead>
              <tr><th>Order ID</th><th>Customer</th><th>Date</th><th>Total</th><th>Paid</th><th>Status</th><th>Update</th><th>View</th></tr>
            </thead>
            <tbody>
              {orders.map(order => (
                <tr key={order._id}>
                  <td><code>#{order._id.slice(-8).toUpperCase()}</code></td>
                  <td>
                    <div style={{ fontWeight: '500' }}>{order.user?.name}</div>
                    <div style={{ fontSize: '0.8rem', color: '#64748b' }}>{order.user?.email}</div>
                  </td>
                  <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                  <td><strong>${order.totalPrice.toFixed(2)}</strong></td>
                  <td>
                    {order.isPaid
                      ? <span className="badge badge-success">Paid</span>
                      : <span className="badge badge-danger">Unpaid</span>}
                  </td>
                  <td><OrderStatusBadge status={order.status} /></td>
                  <td>
                    <select
                      className="form-control"
                      style={{ padding: '4px 8px', fontSize: '0.8rem', width: '130px' }}
                      value={order.status}
                      onChange={(e) => handleStatus(order._id, e.target.value)}
                    >
                      {['pending', 'processing', 'shipped', 'delivered', 'cancelled'].map(s => (
                        <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <Link to={`/order/${order._id}`} className="btn btn-outline btn-sm">
                      <i className="fas fa-eye"></i>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminOrders;
