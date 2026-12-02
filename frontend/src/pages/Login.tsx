import { useState, type FormEvent } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';

import '../styles/auth.css';

function Login() {
  const navigate = useNavigate();

  const { login, user, loading } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);

  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (loading) {
    return (
      <main className="auth-page">
        <p className="auth-loading">Loading...</p>
      </main>
    );
  }

  if (user) {
    return <Navigate to="/profile" replace />;
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await login(email.trim(), password);

      navigate('/profile', { replace: true });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to sign in.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="auth-page">
      <div className="auth-layout">
        <section className="auth-intro">
          <span className="auth-eyebrow">
            WELCOME BACK TO DEJO
          </span>

          <h1>
            Your vision.
            <br />
            Your space.
            <br />
            <span>Your Dejo.</span>
          </h1>

          <p>
            Pick up where you left off. Explore image
            processing and return to your personal
            creative workspace.
          </p>

          <div className="auth-intro-line" />

          <span className="auth-intro-footer">
            DEJO — DIGITAL IMAGE PROCESSING
          </span>
        </section>

        <section className="auth-card">
          <div className="auth-card-header">
            <span className="auth-card-eyebrow">
              WELCOME BACK
            </span>

            <h2>Sign in to Dejo</h2>

            <p>
              New to Dejo?{' '}
              <Link to="/register">
                Create an account
              </Link>
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="auth-field">
              <label htmlFor="login-email">
                Email address
              </label>

              <input
                id="login-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) =>
                  setEmail(event.target.value)
                }
                autoComplete="email"
                required
              />
            </div>

            <div className="auth-field">
              <label htmlFor="login-password">
                Password
              </label>

              <div className="auth-password-wrapper">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) =>
                    setPassword(event.target.value)
                  }
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="auth-show-password"
                  onClick={() =>
                    setShowPassword((current) => !current)
                  }
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            {error && (
              <div className="auth-error" role="alert">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="auth-submit"
              disabled={submitting}
            >
              {submitting ? 'Signing in...' : 'Sign in'}
            </button>
          </form>

          <p className="auth-card-footer">
            Welcome back to your creative space.
          </p>
        </section>
      </div>
    </main>
  );
}

export default Login;