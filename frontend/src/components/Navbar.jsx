import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">

      <h2>🚘 DriveControl</h2>

      <div className="navbar-links">

        <Link to="/">
          Dashboard
        </Link>

        <Link to="/corridas">
          Corridas
        </Link>

        <Link to="/nova-corrida">
          Nova Corrida
        </Link>

      </div>

    </nav>
  );
}

export default Navbar;