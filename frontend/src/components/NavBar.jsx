import { Link } from 'react-router-dom';

export default function NavBar() {
  return (
    <header className="navbar">
      <Link className="brand" to="/">SwiftParcel</Link>
      <nav className="nav-links" aria-label="Main navigation">
        <Link to="/book">Book a parcel</Link>
        <Link to="/parcels">My parcels</Link>
        <Link to="/agent">Agent panel</Link>
      </nav>
    </header>
  );
}
