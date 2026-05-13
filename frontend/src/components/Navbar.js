import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const [keyword, setKeyword] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (keyword.trim()) navigate(`/?keyword=${keyword}`);
    else navigate('/');
  };

  const handleLogout = () => {
    logout();
    setShowDropdown(false);
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          <i className="fas fa-shopping-bag"></i> ShopEase
        </Link>

        <form className="navbar-search" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search products..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
          <button type="submit"><i className="fas fa-search"></i></button>
        </form>

        <div className="navbar-links">
          <Link to="/cart" className="nav-link">
            <i className="fas fa-shopping-cart"></i>
            Cart
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>

          {user ? (
            <div className="dropdown">
              <button
                className="nav-link btn"
                style={{ background: 'none', color: '#cbd5e1' }}
                onClick={() => setShowDropdown(!showDropdown)}
              >
                <i className="fas fa-user-circle"></i>
                {user.name.split(' ')[0]}
                <i className="fas fa-chevron-down" style={{ fontSize: '0.7rem' }}></i>
              </button>
              {showDropdown && (
                <div className="dropdown-menu">
                  <Link to="/orders" className="dropdown-item" onClick={() => setShowDropdown(false)}>
                    <i className="fas fa-box"></i> My Orders
                  </Link>
                  {user.role === 'admin' && (
                    <Link to="/admin" className="dropdown-item" onClick={() => setShowDropdown(false)}>
                      <i className="fas fa-tachometer-alt"></i> Admin Panel
                    </Link>
                  )}
                  <button className="dropdown-item" style={{ width: '100%', textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer', padding: '10px 16px', fontSize: '0.9rem' }} onClick={handleLogout}>
                    <i className="fas fa-sign-out-alt"></i> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/login" className="nav-link"><i className="fas fa-sign-in-alt"></i> Login</Link>
              <Link to="/register" className="nav-link"><i className="fas fa-user-plus"></i> Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
