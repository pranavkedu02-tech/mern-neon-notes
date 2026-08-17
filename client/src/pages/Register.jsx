import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Brand from '../components/Brand';
import Icon from '../components/Icon';
import { register } from '../services/api';

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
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

    if (form.password.length < 6) {
      setError('Your password must contain at least 6 characters.');
      return;
    }

    try {
      setError('');
      setIsSubmitting(true);

      const response = await register(form);

      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));

      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to create your account.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-showcase auth-showcase-register">
        <div className="auth-showcase-brand">
          <Brand />
        </div>

        <div className="auth-showcase-content">
          <div className="hero-badge hero-badge-pink">
            <span className="hero-badge-dot" />
            START ORGANISING
          </div>

          <h1>
            Create space for
            <span> better thinking.</span>
          </h1>

          <p>
            Your notes are private, simple, and always ready when inspiration
            arrives.
          </p>

          <div className="benefit-list">
            <div>
              <span>✦</span>
              <p>Capture every important thought</p>
            </div>
            <div>
              <span>✦</span>
              <p>Access your personal notes securely</p>
            </div>
            <div>
              <span>✦</span>
              <p>Keep your workspace clear and focused</p>
            </div>
          </div>
        </div>

        <p className="auth-showcase-footer">
          Simple notes. Powerful clarity.
        </p>
      </section>

      <section className="auth-form-area">
        <div className="auth-mobile-brand">
          <Brand />
        </div>

        <div className="auth-card">
          <div className="auth-card-heading">
            <p className="eyebrow">CREATE ACCOUNT</p>
            <h2>Start your workspace</h2>
            <p>It takes less than a minute to begin.</p>
          </div>

          {error && (
            <div className="auth-error" role="alert">
              <span>!</span>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="auth-form">
            <label>
              <span>Full name</span>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                required
                autoComplete="name"
              />
            </label>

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
                placeholder="Minimum 6 characters"
                minLength={6}
                required
                autoComplete="new-password"
              />
            </label>

            <button
              type="submit"
              className="primary-button auth-submit-button"
              disabled={isSubmitting}
            >
              <span>{isSubmitting ? 'Creating account...' : 'Create account'}</span>
              {!isSubmitting && <Icon name="arrow" size={18} />}
            </button>
          </form>

          <p className="auth-switch-text">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </section>
    </main>
  );
}

export default Register;