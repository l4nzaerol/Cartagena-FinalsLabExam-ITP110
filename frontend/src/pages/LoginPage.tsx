import { useEffect, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PageShell from '../components/PageShell';
import useAuthStore from '../store/useAuthStore';
import GoogleAuthButton from '../components/GoogleAuthButton';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login, loading, error, user } = useAuthStore();
  const [form, setForm] = useState({ email: '', password: '' });

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    try {
      await login(form);
    } catch {
      // feedback handled by store error state
    }
  };

  useEffect(() => {
    if (user) {
      navigate('/dashboard', { replace: true });
    }
  }, [user, navigate]);

  return (
    <PageShell>
      <div className="auth-wrapper">
        <div className="auth-panel">
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h1 style={{ margin: 0, marginBottom: '0.5rem' }}>Sign In</h1>
            <p className="subtext" style={{ margin: 0 }}>Welcome back to Clarisse Sports</p>
          </div>
          <form onSubmit={handleSubmit}>
            <label>
              Email
              <input type="email" required name="email" value={form.email} onChange={handleChange} />
            </label>
            <label style={{ marginTop: '1rem' }}>
              Password
              <input type="password" required name="password" value={form.password} onChange={handleChange} />
            </label>
            <button className="primary-btn" type="submit" style={{ marginTop: '1.5rem', width: '100%' }} disabled={loading}>
              {loading ? 'Signing in…' : 'Sign In'}
            </button>
          </form>
          {error && (
            <p style={{ color: '#ef4444', marginTop: '1rem' }}>
              {error}
            </p>
          )}
          <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
            <div style={{ marginBottom: '1rem', position: 'relative' }}>
              <div style={{ 
                position: 'absolute', 
                left: 0, 
                right: 0, 
                top: '50%', 
                height: '1px', 
                background: 'rgba(212, 165, 116, 0.2)',
                transform: 'translateY(-50%)'
              }}></div>
              <span style={{ 
                position: 'relative', 
                background: '#ffffff', 
                padding: '0 1rem', 
                color: 'var(--text-muted)',
                fontSize: '0.85rem'
              }}>or</span>
            </div>
            <GoogleAuthButton />
          </div>
          <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            Need an account? <Link to="/register" style={{ color: 'var(--accent-dark)', fontWeight: 600 }}>Register</Link>
          </p>
        </div>
      </div>
    </PageShell>
  );
};

export default LoginPage;

