
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Register() {
  const navigate = useNavigate();
  const { register, login } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      await register(name, email, password);

      setSuccess("Account created successfully! Welcome to Hashnode.");

      await login(email, password);

      setTimeout(() => {
        navigate("/dashboard");
      }, 1000);

    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">

        <div className="auth-brand">
          <Link to="/" className="auth-logo">
            Hashnode<span>.</span>
          </Link>

          <h1>Start your developer journey.</h1>

          <p>
            Create an account and share your knowledge
            with the developer community.
          </p>
        </div>

        <div className="auth-form-section">

          <h2>Create your account</h2>

          <p className="auth-subtitle">
            Enter your details to get started.
          </p>

          {error && (
            <p className="error-message">
              {error}
            </p>
          )}

          {success && (
            <p className="success-message">
              ✓ {success}
            </p>
          )}

          <form onSubmit={handleSubmit}>

            <div className="auth-field">
              <label>Full Name</label>

              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />
            </div>

            <div className="auth-field">
              <label>Email Address</label>

              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>

            <div className="auth-field">
              <label>Password</label>

              <input
                type="password"
                placeholder="Create a password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                minLength={6}
                required
              />
            </div>

            <button
              type="submit"
              className="auth-submit-button"
              disabled={loading}
            >
              {loading ? "Creating account..." : "Create Account"}
            </button>

          </form>

          <p className="auth-switch">
            Already have an account?
            <Link to="/login"> Sign In</Link>
          </p>

          <Link to="/" className="auth-home-link">
            ← Back to Home
          </Link>

        </div>
      </div>
    </div>
  );
}

export default Register;
