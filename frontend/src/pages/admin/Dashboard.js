import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { orderAPI, productAPI, authAPI } from '../../api';
import { Spinner, OrderStatusBadge } from '../../components/Common';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ orders: [], products: [], users: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([orderAPI.getAll(), productAPI.getAll(), authAPI.getUsers()])
      .then(([o, p, u]) => setStats({ orders: o.data, products: p.data, users: u.data }))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner />;

  const revenue = stats.orders.filter(o => o.isPaid).reduce((acc, o) => acc + o.totalPrice, 0);
  const recentOrders = [...stats.orders].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5);

  return (
    <div className="container page">
      <h1 className="page-title"><i className="fas fa-tachometer-alt"></i> Admin Dashboard</h1>

      <div className="admin-stats">
        <div className="stat-card">
          <div className="stat-icon blue"><i className="fas fa-shopping-bag"></i></div>
          <div><div className="stat-value">{stats.orders.length}</div><div className="stat-label">Total Orders</div></div>
        </div>
        <div className="stat-card">
          <div className="stat-icon green"><i className="fas fa-dollar-sign"></i></div>
          <div><div className="stat-value">${revenue.toFixed(0)}</div><div className="stat-label">Revenue</div></div>
        </div>
        <div className="stat-card">
          <div className="stat-icon yellow"><i className="fas fa-box"></i></div>
          <div><div className="stat-value">{stats.products.length}</div><div className="stat-label">Products</div></div>
        </div>
        <div className="stat-card">
          <div className="stat-icon red"><i className="fas fa-users"></i></div>
          <div><div className="stat-value">{stats.users.length}</div><div className="stat-label">Users</div></div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        <div className="card" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
            <h3>Recent Orders</h3>
            <Link to="/admin/orders" className="btn btn-outline btn-sm">View All</Link>
          </div>
          {recentOrders.map(order => (
            <div key={order._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #e2e8f0' }}>
              <div>
                <div style={{ fontWeight: '600', fontSize: '0.9rem' }}>#{order._id.slice(-8).toUpperCase()}</div>
                <div style={{ fontSize: '0.8rem', color: '#64748b' }}>{order.user?.name}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontWeight: '700' }}>${order.totalPrice.toFixed(2)}</div>
                <OrderStatusBadge status={order.status} />
              </div>
            </div>
          ))}
        </div>

        <div className="card" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
            <h3>Quick Actions</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <Link to="/admin/products" className="btn btn-primary"><i className="fas fa-box"></i> Manage Products</Link>
            <Link to="/admin/orders" className="btn btn-secondary"><i className="fas fa-shopping-bag"></i> Manage Orders</Link>
            <Link to="/admin/users" className="btn btn-outline"><i className="fas fa-users"></i> View Users</Link>
          </div>
          <div style={{ marginTop: '20px' }}>
            <h4 style={{ marginBottom: '12px', fontSize: '0.9rem', color: '#64748b' }}>Order Status Breakdown</h4>
            {['pending', 'processing', 'shipped', 'delivered'].map(s => {
              const count = stats.orders.filter(o => o.status === s).length;
              return (
                <div key={s} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <OrderStatusBadge status={s} />
                  <strong>{count}</strong>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
