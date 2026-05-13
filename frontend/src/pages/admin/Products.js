import React, { useState, useEffect } from 'react';
import { productAPI } from '../../api';
import { Spinner, Alert } from '../../components/Common';
import { toast } from 'react-toastify';

const EMPTY = { name: '', description: '', price: '', image: '', category: '', brand: '', countInStock: '' };

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [editId, setEditId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const fetchProducts = () => {
    productAPI.getAll().then(({ data }) => setProducts(data)).finally(() => setLoading(false));
  };

  useEffect(() => { fetchProducts(); }, []);

  const openCreate = () => { setForm(EMPTY); setEditId(null); setError(''); setShowModal(true); };
  const openEdit = (p) => { setForm({ ...p, price: p.price.toString(), countInStock: p.countInStock.toString() }); setEditId(p._id); setError(''); setShowModal(true); };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const payload = { ...form, price: Number(form.price), countInStock: Number(form.countInStock) };
      if (editId) await productAPI.update(editId, payload);
      else await productAPI.create(payload);
      toast.success(editId ? 'Product updated!' : 'Product created!');
      setShowModal(false);
      fetchProducts();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save product');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete "${name}"?`)) return;
    try {
      await productAPI.delete(id);
      toast.success('Product deleted!');
      fetchProducts();
    } catch { toast.error('Failed to delete'); }
  };

  if (loading) return <Spinner />;

  return (
    <div className="container page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h1 className="page-title" style={{ margin: 0 }}><i className="fas fa-box"></i> Products</h1>
        <button className="btn btn-primary" onClick={openCreate}><i className="fas fa-plus"></i> Add Product</button>
      </div>

      <div className="card">
        <div className="table-wrapper">
          <table>
            <thead>
              <tr><th>Image</th><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {products.map(p => (
                <tr key={p._id}>
                  <td><img src={p.image} alt={p.name} style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '6px' }} /></td>
                  <td><strong>{p.name}</strong><br /><small style={{ color: '#64748b' }}>{p.brand}</small></td>
                  <td><span className="badge badge-info">{p.category}</span></td>
                  <td><strong>${p.price.toFixed(2)}</strong></td>
                  <td>
                    <span className={`badge badge-${p.countInStock > 0 ? 'success' : 'danger'}`}>
                      {p.countInStock > 0 ? p.countInStock : 'Out'}
                    </span>
                  </td>
                  <td style={{ display: 'flex', gap: '8px' }}>
                    <button className="btn btn-outline btn-sm" onClick={() => openEdit(p)}><i className="fas fa-edit"></i></button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(p._id, p.name)}><i className="fas fa-trash"></i></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000, padding: '20px' }}>
          <div className="card" style={{ padding: '32px', width: '100%', maxWidth: '560px', maxHeight: '90vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
              <h2>{editId ? 'Edit Product' : 'Add Product'}</h2>
              <button onClick={() => setShowModal(false)} style={{ background: 'none', fontSize: '1.2rem', color: '#64748b' }}>✕</button>
            </div>
            {error && <Alert>{error}</Alert>}
            <form onSubmit={handleSave}>
              {[['name', 'Product Name', 'text'], ['brand', 'Brand', 'text'], ['image', 'Image URL', 'url']].map(([field, label, type]) => (
                <div className="form-group" key={field}>
                  <label className="form-label">{label}</label>
                  <input className="form-control" type={type} value={form[field]}
                    onChange={(e) => setForm({ ...form, [field]: e.target.value })} required />
                </div>
              ))}
              <div className="form-group">
                <label className="form-label">Category</label>
                <select className="form-control" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} required>
                  <option value="">Select category</option>
                  {['Electronics', 'Clothing', 'Footwear', 'Kitchen', 'Sports'].map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea className="form-control" rows="3" value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })} required />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group">
                  <label className="form-label">Price ($)</label>
                  <input className="form-control" type="number" min="0" step="0.01" value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Stock</label>
                  <input className="form-control" type="number" min="0" value={form.countInStock}
                    onChange={(e) => setForm({ ...form, countInStock: e.target.value })} required />
                </div>
              </div>
              <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                <button className="btn btn-primary" type="submit" disabled={saving} style={{ flex: 1 }}>
                  {saving ? 'Saving...' : editId ? 'Update Product' : 'Create Product'}
                </button>
                <button className="btn btn-outline" type="button" onClick={() => setShowModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProducts;
