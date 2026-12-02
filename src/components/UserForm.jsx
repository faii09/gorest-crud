import { useState } from 'react';

export default function UserForm({ currentUser, onSubmit, onCancel }) {
  const [formData, setFormData] = useState(
    currentUser || {
      name: '',
      email: '',
      gender: 'male',
      status: 'active',
    }
  );
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Nama wajib diisi';
    if (!formData.email.trim()) {
      errs.email = 'Email wajib diisi';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errs.email = 'Format email tidak valid';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form-box">
      <h3 style={{ marginTop: 0, marginBottom: '16px', color: '#1e293b' }}>
        {currentUser ? 'Edit Pengguna' : 'Tambah Pengguna Baru'}
      </h3>

      <div className="form-group">
        <label>Nama Lengkap</label>
        <input
          type="text"
          className="form-control"
          placeholder="Masukkan nama..."
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
        {errors.name && <small style={{ color: '#dc2626', marginTop: '4px' }}>{errors.name}</small>}
      </div>

      <div className="form-group">
        <label>Alamat Email</label>
        <input
          type="email"
          className="form-control"
          placeholder="nama@email.com"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
        {errors.email && <small style={{ color: '#dc2626', marginTop: '4px' }}>{errors.email}</small>}
      </div>

      <div style={{ display: 'flex', gap: '16px' }}>
        <div className="form-group" style={{ flex: 1 }}>
          <label>Jenis Kelamin</label>
          <select
            className="form-control"
            value={formData.gender}
            onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
          >
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>

        <div className="form-group" style={{ flex: 1 }}>
          <label>Status</label>
          <select
            className="form-control"
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>

      <div style={{ marginTop: '12px' }}>
        <button type="submit" className="btn btn-primary">
          {currentUser ? 'Update Data' : 'Simpan User'}
        </button>
        {currentUser && (
          <button type="button" onClick={onCancel} className="btn btn-secondary" style={{ marginLeft: '8px' }}>
            Batal
          </button>
        )}
      </div>
    </form>
  );
}