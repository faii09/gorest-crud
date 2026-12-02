import { useState, useEffect } from 'react';
import axiosInstance from '../api/axiosInstance';
import UserForm from '../components/UserForm';
import Notification from '../components/Notification';

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState({ message: '', type: '' });
  const [editingUser, setEditingUser] = useState(null);
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
  };

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await axiosInstance.get(`/users?page=${page}&per_page=10`);
      setUsers(response.data);
    } catch (err) {
      showNotification(
        err.response?.data?.message || 'Gagal mengambil data pengguna',
        'error'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [page]);

  const handleFormSubmit = async (formData) => {
    try {
      if (editingUser) {
        await axiosInstance.put(`/users/${editingUser.id}`, formData);
        showNotification('Data pengguna berhasil diperbarui!');
        setEditingUser(null);
      } else {
        await axiosInstance.post('/users', formData);
        showNotification('Pengguna baru berhasil ditambahkan!');
      }
      fetchUsers();
    } catch (err) {
      const apiErrors = err.response?.data;
      let errorMsg = 'Terjadi kesalahan saat menyimpan data.';
      if (Array.isArray(apiErrors)) {
        errorMsg = apiErrors.map((e) => `${e.field} ${e.message}`).join(', ');
      }
      showNotification(errorMsg, 'error');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus pengguna ini?')) {
      try {
        await axiosInstance.delete(`/users/${id}`);
        showNotification('Pengguna berhasil dihapus!');
        fetchUsers();
      } catch (err) {
        showNotification(
          err.response?.data?.message || 'Gagal menghapus pengguna',
          'error'
        );
      }
    }
  };

  const sortedUsers = [...users].sort((a, b) => {
    const valA = (a[sortBy] || '').toLowerCase();
    const valB = (b[sortBy] || '').toLowerCase();
    if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
    if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
    return 0;
  });

  return (
    <div className="card-container">
      <h2 className="title">Manajemen Pengguna (GoRest API)</h2>

      <Notification
        message={notification.message}
        type={notification.type}
        onClose={() => setNotification({ message: '', type: '' })}
      />

      <UserForm
        key={editingUser ? editingUser.id : 'new-user'}
        currentUser={editingUser}
        onSubmit={handleFormSubmit}
        onCancel={() => setEditingUser(null)}
      />

      <div className="controls-bar">
        <div>
          <label style={{ fontWeight: 600, fontSize: '14px', marginRight: '8px' }}>
            Urutkan Berdasarkan:
          </label>
          <select
            className="form-control"
            style={{ display: 'inline-block', width: 'auto' }}
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="name">Nama</option>
            <option value="email">Email</option>
          </select>
          <button
            className="btn btn-secondary"
            onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
            style={{ marginLeft: '8px', padding: '8px 12px' }}
          >
            {sortOrder === 'asc' ? '⬆ Asc' : '⬇ Desc'}
          </button>
        </div>
      </div>

      {loading ? (
        <p style={{ textAlign: 'center', padding: '20px' }}>Memuat data...</p>
      ) : (
        <table className="styled-table">
          <thead>
            <tr>
              <th>Nama</th>
              <th>Email</th>
              <th>Jenis Kelamin</th>
              <th>Status</th>
              <th style={{ textAlign: 'center' }}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {sortedUsers.map((u) => (
              <tr key={u.id}>
                <td><strong>{u.name}</strong></td>
                <td>{u.email}</td>
                <td style={{ textTransform: 'capitalize' }}>{u.gender}</td>
                <td>
                  <span className={`badge badge-${u.status}`}>
                    {u.status}
                  </span>
                </td>
                <td style={{ textAlign: 'center' }}>
                  <button onClick={() => setEditingUser(u)} className="btn btn-edit">
                    Edit
                  </button>
                  <button onClick={() => handleDelete(u.id)} className="btn btn-delete">
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '12px', marginTop: '20px' }}>
        <button
          className="btn btn-secondary"
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Sebelumnya
        </button>
        <span style={{ fontWeight: 600, fontSize: '14px' }}>Halaman {page}</span>
        <button className="btn btn-secondary" onClick={() => setPage(page + 1)}>
          Selanjutnya
        </button>
      </div>
    </div>
  );
}