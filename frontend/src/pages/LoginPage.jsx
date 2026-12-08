import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('customer');
  const { customer, login, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();
    const name = email.split('@')[0].replace(/[._-]/g, ' ');

    login({
      customer: { name, email },
      token: 'swiftparcel-demo-session',
      role,
    });

    navigate(location.state?.from?.pathname || '/book', { replace: true });
  }

  if (customer) {
    return (
      <section className="welcome-panel">
        <div className="welcome-copy">
          <span className="eyebrow">Your delivery dashboard</span>
          <h1>Welcome back, {customer.name}.</h1>
          <p>Book a shipment, follow a parcel, or manage your SwiftParcel deliveries.</p>
        </div>
        <div className="welcome-actions">
          <button className="button button-primary" type="button" onClick={() => navigate('/book')}>
            Book a parcel
          </button>
          <button className="button button-quiet" type="button" onClick={() => navigate('/my-parcels')}>
            View my parcels
          </button>
          <button className="text-button" type="button" onClick={logout}>
            Sign in as someone else
          </button>
        </div>
      </section>
    );
  }

  return (
    <div className="login-layout">
      <section className="login-intro">
        <span className="eyebrow">SwiftParcel delivery network</span>
        <h1>Every parcel, on its way.</h1>
        <p>Book a courier and keep every delivery moving with one simple dashboard.</p>
        <div className="intro-stat">
          <span className="intro-stat-icon" aria-hidden="true">↗</span>
          <span><strong>Simple shipping</strong><br />From booking to doorstep</span>
        </div>
      </section>

      <section className="form-panel login-panel">
        <div className="section-heading">
          <span className="eyebrow">Get started</span>
          <h2>Sign in</h2>
          <p>Enter your details to open the project dashboard.</p>
        </div>
        <form className="form-stack" onSubmit={handleSubmit}>
          <label className="field">
            <span>Email address</span>
            <input
              autoComplete="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              required
            />
          </label>
          <label className="field">
            <span>Password</span>
            <input
              autoComplete="current-password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter your password"
              minLength="4"
              required
            />
          </label>
          <label className="field">
            <span>Account type</span>
            <select value={role} onChange={(event) => setRole(event.target.value)}>
              <option value="customer">Customer</option>
              <option value="agent">Delivery agent</option>
            </select>
          </label>
          <button className="button button-primary button-wide" type="submit">
            Continue to dashboard <span aria-hidden="true">→</span>
          </button>
        </form>
        <p className="form-note">Starter demo sign-in only. Authentication is not connected to the backend yet.</p>
      </section>
    </div>
  );
}
