import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { UserContext } from "../context/UserContext";
import "../styles/Login.css";

function Login() {
  const navigate = useNavigate();
  const { loginUser } = useContext(UserContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8080/users/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      if (response.ok) {
        const userData = await response.json();
        loginUser(userData);
        alert("Logged in successfully!");
        navigate("/home");
      } else {
        const errMsg = await response.text();
        alert(errMsg || "Invalid email or password!");
      }
    } catch (error) {
      console.error("Error during login:", error);
      alert("Cannot connect to the backend server!");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        {/* Left Side: Merged image of Audi RS7 */}
        <div className="login-image-side">
          <div className="login-image-overlay">
          </div>
        </div>

        {/* Right Side: Login Box */}
        <div className="login-form-side">
          <h1>RideHub</h1>
          <p className="tagline">Drive Your Journey With Confidence</p>
          <h2>Welcome Back</h2>

          <form onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <div className="password-box">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <span
                className="eye-icon"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>

            <div className="forgot-password">
              <Link to="/forgot-password">Forgot Password?</Link>
            </div>

            <button type="submit">Login</button>
          </form>

          <p className="signup-text">
            Don't have an account?
            <Link to="/signup"> Create Account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;