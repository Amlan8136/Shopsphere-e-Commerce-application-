import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const Profile = () => {
  const { user, logout } = useAuth();
  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '3rem', maxWidth: '600px' }}>
      <h1 className="page-title">My Profile</h1>
      <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '16px', padding: '2rem', marginTop: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', marginBottom: '2rem' }}>
          <div style={{ width: '64px', height: '64px', background: 'linear-gradient(135deg, var(--primary), #f59e0b)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: '700', color: '#fff', flexShrink: 0 }}>
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 style={{ fontFamily: 'Syne', fontWeight: '700', marginBottom: '0.2rem' }}>{user?.name}</h2>
            <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>{user?.email}</p>
            {user?.role === 'admin' && <span className="tag" style={{ marginTop: '0.3rem', display: 'inline-block' }}>Admin</span>}
          </div>
        </div>
        <div style={{ display: 'grid', gap: '0.8rem' }}>
          <Link to="/orders" className="btn btn-outline" style={{ justifyContent: 'center' }}>📦 My Orders</Link>
          {user?.role === 'admin' && <Link to="/admin" className="btn btn-outline" style={{ justifyContent: 'center' }}>⚙️ Admin Dashboard</Link>}
          <button className="btn btn-danger" style={{ width: '100%', justifyContent: 'center' }} onClick={logout}>Logout</button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
