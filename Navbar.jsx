import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        Todo Manager
      </div>

      <div className="navbar-right">
        <Link to="/" className="nav-link">
          🏠 Home
        </Link>

        <Link to="/" className="nav-link">
          📋 All Todos
        </Link>

        <Link to="/add" className="nav-button">
          + Add Todo
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
