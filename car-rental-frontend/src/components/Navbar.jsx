import { Link } from "react-router-dom";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import { FaCarSide, FaHome, FaUserCircle, FaPhoneAlt, FaSignOutAlt, FaSearch } from "react-icons/fa";
import "../styles/Navbar.css";

function Navbar() {
  const { logoutUser } = useContext(UserContext);

  return (
    <nav className="navbar">

      <div className="logo">
        <FaCarSide />
        <span>RideHub</span>
      </div>

      <div className="nav-links">
        <Link to="/home"><FaHome /> Home</Link>
        <Link to="/profile"><FaUserCircle /> Profile</Link>
        <Link to="/contact"><FaPhoneAlt /> Contact Us</Link>
        <Link to="/" onClick={logoutUser}><FaSignOutAlt /> Logout</Link>
      </div>

      <div className="search-box">
        <FaSearch className="search-icon" />
        <input
          type="text"
          placeholder="Search Cars..."
        />
      </div>

    </nav>
  );
}

export default Navbar;