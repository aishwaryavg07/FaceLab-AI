
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock } from "lucide-react";

import Temp from "../../components/auth/Temp";
import AuthInput from "../../components/auth/AuthInput";
import AuthButton from "../../components/auth/AuthButton";

import { loginUser } from "../../services/Api";

function Login() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

    setError("");
  };

  // Handle login
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {

      // Call backend login API
      const response = await loginUser({
        email: formData.email.trim(),
        password: formData.password
      });

      // Store JWT token
      if (remember) {
        localStorage.setItem(
          "access_token",
          response.access_token
        );
        sessionStorage.removeItem("access_token");
      } else {
        sessionStorage.setItem(
          "access_token",
          response.access_token
        );
        localStorage.removeItem("access_token");
      }

      // Store token type
      sessionStorage.setItem(
        "token_type",
        response.token_type
      );

      // Navigate to dashboard
      navigate("/dashboard");

    } catch (err) {

      console.error("Login error:", err);

      if (err.response) {
        setError(
          err.response.data.detail ||
          "Login failed. Please try again."
        );
      } else {
        setError(
          "Unable to connect to the server. Please try again."
        );
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <Temp
      title="Welcome back"
      subtitle="Enter your credentials to access your account."
    >

      <form onSubmit={handleSubmit} className="auth-form">

        <AuthInput
          label="Email address"
          name="email"
          type="email"
          placeholder="you@example.com"
          icon={Mail}
          value={formData.email}
          onChange={handleChange}
        />

        <AuthInput
          label="Password"
          name="password"
          type="password"
          placeholder="Enter your password"
          icon={Lock}
          value={formData.password}
          onChange={handleChange}
        />

        <div className="form-options">

          <label className="remember-option">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) =>
                setRemember(e.target.checked)
              }
            />
            Remember me
          </label>

          <Link to="/forgot-password">
            Forgot password?
          </Link>

        </div>

        {error && (
          <p className="auth-error" role="alert">
            {error}
          </p>
        )}

        <AuthButton>
          {loading ? "Signing in..." : "Sign In"}
        </AuthButton>

        <div className="auth-divider">
          <span>OR</span>
        </div>

        <p className="auth-switch">
          Don't have an account?
          <Link to="/register"> Create account</Link>
        </p>

      </form>

    </Temp>
  );
}

export default Login;
