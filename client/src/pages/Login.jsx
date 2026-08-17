import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Brand from '../components/Brand';
import Icon from '../components/Icon';
import { login } from '../services/api';

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: '',
    password: '',
  });

  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    setForm((currentForm) => ({
      ...currentForm,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setError('');
      setIsSubmitting(true);

      const response = await login(form);

      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));

      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to sign in. Try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-showcase">
        <div className="auth-showcase-brand">
          <Brand />
        </div>

        <div className="auth-showcase-content">
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            FOCUSED THINKING
          </div>

          <h1>
            Your ideas deserve
            <span> a better home.</span>
          </h1>

          <p>
            Neon Notes helps you collect thoughts, preserve clarity, and keep
            your day organised.
          </p>

          <div className="showcase-note-preview">
            <div className="showcase-preview-top">
              <span>DAILY FOCUS</span>
              <Icon name="note" size={18} />
            </div>
            <h3>Make progress, not noise.</h3>
            <p>One clear note can turn a busy day into a purposeful one.</p>
            <div className="showcase-preview-line" />
            <span className="showcase-preview-date">Your private workspace</span>
          </div>
        </div>

        <p className="auth-showcase-footer">
          Designed for your thoughts. Built for focus.
        </p>
      </section>

      <section className="auth-form-area">
        <div className="auth-mobile-brand">
          <Brand />
        </div>

        <div className="auth-card">
          <div className="auth-card-heading">
            <p className="eyebrow">WELCOME BACK</p>
            <h2>Sign in to your workspace</h2>
            <p>Enter your details to continue to your notes.</p>
          </div>

          {error && (
            <div className="auth-error" role="alert">
              <span>!</span>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="auth-form">
            <label>
              <span>Email address</span>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
                autoComplete="email"
              />
            </label>

            <label>
              <span>Password</span>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
                autoComplete="current-password"
              />
            </label>

            <button
              type="submit"
              className="primary-button auth-submit-button"
              disabled={isSubmitting}
            >
              <span>{isSubmitting ? 'Signing in...' : 'Sign in'}</span>
              {!isSubmitting && <Icon name="arrow" size={18} />}
            </button>
          </form>

          <p className="auth-switch-text">
            New to Neon Notes? <Link to="/register">Create an account</Link>
          </p>
        </div>
      </section>
    </main>
  );
}

export default Login;