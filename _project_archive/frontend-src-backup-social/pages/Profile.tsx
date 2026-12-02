import { Link, Navigate, useNavigate } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';

import '../styles/auth.css';

function Profile() {
  const navigate = useNavigate();

  const { user, loading, logout } = useAuth();

  if (loading) {
    return (
      <main className="auth-page">
        <p className="auth-loading">Loading...</p>
      </main>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  function handleLogout() {
    logout();
    navigate('/login', { replace: true });
  }

  return (
    <main className="auth-page">
      <div className="auth-card" style={{ width: 'min(100%, 520px)' }}>
        <div className="auth-card-header">
          <span className="auth-card-eyebrow">
            YOUR ACCOUNT
          </span>

          <h2>My Profile</h2>

          <p>
            Welcome to your personal Dejo workspace.
          </p>
        </div>

        <div className="auth-field">
          <label>Full name</label>
          <p>{user.full_name}</p>
        </div>

        <div className="auth-field">
          <label>Email address</label>
          <p>{user.email}</p>
        </div>

        <Link
          to="/my-gallery"
          className="auth-submit"
          style={{ textDecoration: 'none' }}
        >
          Open My Gallery
        </Link>

        <button
          type="button"
          className="auth-submit"
          onClick={handleLogout}
          style={{
            background: 'transparent',
            color: 'var(--accent)',
          }}
        >
          Log out
        </button>
      </div>
    </main>
  );
}

export default Profile;