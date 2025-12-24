import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="nav">
      <h2 className="logo">🚆 Train Booking</h2>

      {/* Centered Links */}
      <div className="nav-center">
        <Link to="/">Home</Link>
        <Link to="/signup">Sign Up</Link>
        <Link to="/login">Login</Link>
        <Link to="/trains">Manage Trains</Link>

      </div>
    </nav>
  );
}

export default Navbar;
