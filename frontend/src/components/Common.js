import React from 'react';

export const Spinner = () => (
  <div className="spinner-wrap"><div className="spinner"></div></div>
);

export const Alert = ({ type = 'danger', children }) => (
  <div className={`alert alert-${type}`}>
    <i className={`fas fa-${type === 'danger' ? 'exclamation-circle' : type === 'success' ? 'check-circle' : 'info-circle'}`}></i>
    {children}
  </div>
);

export const Stars = ({ rating, numReviews }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(
      <i key={i} className={`fas fa-star${i <= Math.round(rating) ? '' : '-o'}`}
        style={{ color: i <= Math.round(rating) ? '#f59e0b' : '#d1d5db' }}></i>
    );
  }
  return (
    <span className="stars">
      {stars} {numReviews !== undefined && <span style={{ color: '#64748b', fontSize: '0.8rem' }}>({numReviews})</span>}
    </span>
  );
};

export const OrderStatusBadge = ({ status }) => {
  const map = {
    pending: 'warning', processing: 'info',
    shipped: 'info', delivered: 'success', cancelled: 'danger',
  };
  return <span className={`badge badge-${map[status] || 'secondary'}`}>{status}</span>;
};

export const Footer = () => (
  <footer className="footer">
    <div className="footer-grid">
      <div>
        <div className="footer-brand"><i className="fas fa-shopping-bag"></i> ShopEase</div>
        <p style={{ fontSize: '0.85rem' }}>Your one-stop shop for everything you need.</p>
      </div>
      <div>
        <h4>Quick Links</h4>
        <ul>
          <li><a href="/">Home</a></li>
          <li><a href="/cart">Cart</a></li>
          <li><a href="/orders">My Orders</a></li>
        </ul>
      </div>
      <div>
        <h4>Categories</h4>
        <ul>
          <li><a href="/?category=Electronics">Electronics</a></li>
          <li><a href="/?category=Clothing">Clothing</a></li>
          <li><a href="/?category=Footwear">Footwear</a></li>
        </ul>
      </div>
      <div>
        <h4>Contact</h4>
        <ul>
          <li><i className="fas fa-envelope"></i> support@shopease.com</li>
          <li><i className="fas fa-phone"></i> +1 800 123 4567</li>
        </ul>
      </div>
    </div>
    <div className="footer-bottom">
      © {new Date().getFullYear()} ShopEase. All rights reserved.
    </div>
  </footer>
);
