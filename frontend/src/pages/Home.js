import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { productAPI } from '../api';
import { Spinner, Alert, Stars } from '../components/Common';
import { useCart } from '../context/CartContext';
import { toast } from 'react-toastify';

const CATEGORIES = ['All', 'Electronics', 'Clothing', 'Footwear', 'Kitchen', 'Sports'];

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState('All');
  const { dispatch } = useCart();
  const navigate = useNavigate();

  const keyword = searchParams.get('keyword') || '';

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      try {
        const params = {};
        if (keyword) params.keyword = keyword;
        if (activeCategory !== 'All') params.category = activeCategory;
        const { data } = await productAPI.getAll(params);
        setProducts(data);
      } catch {
        setError('Failed to load products');
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [keyword, activeCategory]);

  const addToCart = (e, product) => {
    e.stopPropagation();
    if (product.countInStock === 0) return;
    dispatch({ type: 'ADD_ITEM', payload: product });
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <div>
      {!keyword && (
        <div className="hero">
          <h1>Welcome to ShopEase</h1>
          <p>Discover amazing products at unbeatable prices</p>
          <div className="hero-btns">
            <button className="btn btn-secondary" style={{ fontSize: '1rem', padding: '12px 28px' }}
              onClick={() => document.getElementById('products').scrollIntoView({ behavior: 'smooth' })}>
              <i className="fas fa-shopping-bag"></i> Shop Now
            </button>
            <Link to="/register" className="btn btn-outline" style={{ color: 'white', borderColor: 'white', fontSize: '1rem', padding: '12px 28px' }}>
              <i className="fas fa-user-plus"></i> Join Free
            </Link>
          </div>
        </div>
      )}

      <div className="container" id="products">
        <div style={{ paddingTop: '30px' }}>
          {keyword && (
            <div style={{ marginBottom: '16px' }}>
              <h2 className="page-title">Results for "{keyword}"</h2>
              <Link to="/" className="btn btn-outline btn-sm"><i className="fas fa-arrow-left"></i> Back</Link>
            </div>
          )}

          {!keyword && (
            <div className="category-filter" style={{ marginTop: '24px' }}>
              {CATEGORIES.map(cat => (
                <button key={cat} className={`cat-btn ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat)}>{cat}</button>
              ))}
            </div>
          )}

          {loading ? <Spinner /> : error ? <Alert>{error}</Alert> : (
            <>
              <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '8px' }}>
                {products.length} product{products.length !== 1 ? 's' : ''} found
              </p>
              {products.length === 0 ? (
                <Alert type="info">No products found. Try a different search or category.</Alert>
              ) : (
                <div className="products-grid">
                  {products.map(product => (
                    <div key={product._id} className="product-card" onClick={() => navigate(`/product/${product._id}`)}>
                      <img src={product.image} alt={product.name} />
                      <div className="product-card-body">
                        <div className="product-card-brand">{product.brand} · {product.category}</div>
                        <div className="product-card-title">{product.name}</div>
                        <div className="product-card-price">${product.price.toFixed(2)}</div>
                      </div>
                      <div className="product-card-footer">
                        <Stars rating={product.rating} numReviews={product.numReviews} />
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={(e) => addToCart(e, product)}
                          disabled={product.countInStock === 0}
                        >
                          {product.countInStock === 0 ? 'Out of Stock' : <><i className="fas fa-cart-plus"></i> Add</>}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
