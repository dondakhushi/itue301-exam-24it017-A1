import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function NavBar() {
  const { customer, role, token, logout } = useAuth();

  return (
    <header className="navbar">
      <Link className="brand" to="/" aria-label="SwiftParcel home">
        <span className="brand-mark" aria-hidden="true">S</span>
        <span>SwiftParcel</span>
      </Link>
      <nav className="nav-links" aria-label="Main navigation">
        <Link to="/book">Book a parcel</Link>
        <Link to="/my-parcels">My parcels</Link>
        <Link to="/agent">Agent panel</Link>
      </nav>
      <div className="nav-account">
        {token ? (
          <>
            <span className="account-name">{customer?.name || customer?.email}</span>
            <button className="button button-quiet button-small" type="button" onClick={logout}>
              Log out
            </button>
          </>
        ) : (
          <Link className="button button-quiet button-small" to="/">
            Sign in
          </Link>
        )}
        {token && <span className="role-pill">{role}</span>}
      </div>
    </header>
  );
}
