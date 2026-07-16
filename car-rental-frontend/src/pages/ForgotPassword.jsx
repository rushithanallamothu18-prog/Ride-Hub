import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import "../styles/Login.css";

function ForgotPassword() {
  const navigate = useNavigate();

  return (
    <div className="login-container" style={{ position: "relative" }}>
      <button
        className="back-arrow-btn"
        onClick={() => navigate("/")}
        title="Back to Login"
      >
        <FaArrowLeft />
      </button>

      <div className="login-box">
        <div className="logo">
          🔒
        </div>

        <h1>RideHub</h1>

        <p className="tagline">
          Reset Your Password
        </p>

        <form onSubmit={(e) => { e.preventDefault(); alert("Verification Email Sent!"); }}>
          <input
            type="email"
            placeholder="Enter Registered Email"
            required
          />

          <button type="submit">
            Verify Email
          </button>
        </form>
      </div>
    </div>
  );
}

export default ForgotPassword;