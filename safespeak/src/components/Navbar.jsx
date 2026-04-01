import "../styles/navbar.css";
import { FaShieldAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import logo from '../assets/logo4.png';

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        <img src={logo} alt="SafeSpeak Logo" className="logo-image" />
        SafeSpeak
      </div>

      <div className="nav-buttons">

        <Link to="/auth">
          <button className="login-btn">Login</button>
        </Link>

        <Link to="/auth">
          <button className="getstarted-btn">Get Started</button>
        </Link>

      </div>

    </nav>
  );
}

export default Navbar;