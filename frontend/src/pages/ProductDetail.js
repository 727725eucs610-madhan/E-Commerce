import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productAPI } from '../api';
import { Spinner, Alert, Stars } from '../components/Common';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { dispatch } = useCart();
  const { user } = useAuth();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [qty, setQty] = useState(1);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewLoading, setReviewLoading] = useState(false);

  const fetchProduct = async () => {
    try {
      const { data } = await productAPI.getById(id);
      setProduct(data);
    } catch {
      setError('Product not found');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProduct(); }, [id]);

  const addToCart = () => {
    dispatch({ type: 'ADD_ITEM', payload: { ...product, qty } });
    toast.success('Added to cart!');
    navigate('/cart');
  };

  const submitReview = async (e) => {
    e.preventDefault();
    if (!user) return navigate('/login');
    setReviewLoading(true);
    try {
      await productAPI.addReview(id, { rating, comment });
      toast.success('Review submitted!');
      setComment('');
      fetchProduct();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit review');
    } finally {
      setReviewLoading(false);
    }
  };

  if (loading) return <Spinner />;
  if (error) return <div className="container"><Alert>{error}</Alert></div>;

  return (
    <div className="container page">
      <button className="btn btn-outline btn-sm" style={{ marginBottom: '20px' }} onClick={() => navigate(-1)}>
        <i className="fas fa-arrow-left"></i> Back
      </button>

      <div className="product-detail">
        <div>
          <img src={product.image} alt={product.name} />
        </div>
        <div className="product-detail-info">
          <span className="badge badge-info">{product.category}</span>
          <h1 style={{ marginTop: '12px' }}>{product.name}</h1>
          <p style={{ color: '#64748b', margin: '4px 0' }}>{product.brand}</p>
          <Stars rating={product.rating} numReviews={product.numReviews} />
          <div className="product-detail-price">${product.price.toFixed(2)}</div>
          <p style={{ color: '#475569', lineHeight: '1.6', marginBottom: '20px' }}>{product.description}</p>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
            <span style={{ fontWeight: '500' }}>Status:</span>
            {product.countInStock > 0
              ? <span className="badge badge-success">In Stock ({product.countInStock})</span>
              : <span className="badge badge-danger">Out of Stock</span>}
          </div>

          {product.countInStock > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
              <span style={{ fontWeight: '500' }}>Qty:</span>
              <select className="form-control" style={{ width: '80px' }} value={qty}
                onChange={(e) => setQty(Number(e.target.value))}>
                {[...Array(Math.min(product.countInStock, 10))].map((_, i) => (
                  <option key={i + 1} value={i + 1}>{i + 1}</option>
                ))}
              </select>
            </div>
          )}

          <button className="btn btn-primary" style={{ fontSize: '1rem', padding: '12px 28px' }}
            onClick={addToCart} disabled={product.countInStock === 0}>
            <i className="fas fa-cart-plus"></i> Add to Cart
          </button>
        </div>
      </div>

      {/* Reviews */}
      <div style={{ marginTop: '40px' }}>
        <h2 style={{ marginBottom: '20px' }}>Customer Reviews</h2>
        {product.reviews.length === 0 && <Alert type="info">No reviews yet. Be the first!</Alert>}
        {product.reviews.map(r => (
          <div key={r._id} className="card" style={{ padding: '16px', marginBottom: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <strong>{r.name}</strong>
              <span style={{ color: '#64748b', fontSize: '0.8rem' }}>{new Date(r.createdAt).toLocaleDateString()}</span>
            </div>
            <Stars rating={r.rating} />
            <p style={{ marginTop: '8px', color: '#475569' }}>{r.comment}</p>
          </div>
        ))}

        {user && (
          <div className="card" style={{ padding: '24px', marginTop: '20px' }}>
            <h3 style={{ marginBottom: '16px' }}>Write a Review</h3>
            <form onSubmit={submitReview}>
              <div className="form-group">
                <label className="form-label">Rating</label>
                <select className="form-control" value={rating} onChange={(e) => setRating(Number(e.target.value))}>
                  {[5, 4, 3, 2, 1].map(r => <option key={r} value={r}>{r} Star{r > 1 ? 's' : ''}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Comment</label>
                <textarea className="form-control" rows="3" value={comment}
                  onChange={(e) => setComment(e.target.value)} required />
              </div>
              <button className="btn btn-primary" type="submit" disabled={reviewLoading}>
                {reviewLoading ? 'Submitting...' : 'Submit Review'}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
