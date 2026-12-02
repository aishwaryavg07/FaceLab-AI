
import { useState } from "react";
import { Link } from "react-router-dom";
import { User, Mail, Lock } from "lucide-react";

import Temp from "../../components/auth/Temp";
import AuthInput from "../../components/auth/AuthInput";
import AuthButton from "../../components/auth/AuthButton";
import api from "../../services/Api";

function Register() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    if (formData.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/api/auth/register", {
        full_name: formData.fullName,
        email: formData.email,
        password: formData.password
      });

      setSuccess("Account created successfully!");

      console.log("Registered user:", response.data);

      setFormData({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: ""
      });

    } catch (err) {
      const message =
        err.response?.data?.detail ||
        "Registration failed. Please try again.";

      setError(message);

      console.error("Registration error:", err);

    } finally {
      setLoading(false);
    }
  };

  return (
    <Temp
      title="Create an account"
      subtitle="Join FaceLab AI and experience intelligent identity management."
    >
      <form onSubmit={handleSubmit} className="auth-form">

        <AuthInput
          label="Full name"
          name="fullName"
          placeholder="Enter your full name"
          icon={User}
          value={formData.fullName}
          onChange={handleChange}
        />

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
          placeholder="Minimum 8 characters"
          icon={Lock}
          value={formData.password}
          onChange={handleChange}
        />

        <AuthInput
          label="Confirm password"
          name="confirmPassword"
          type="password"
          placeholder="Re-enter your password"
          icon={Lock}
          value={formData.confirmPassword}
          onChange={handleChange}
        />

        {error && (
          <p className="auth-error">{error}</p>
        )}

        {success && (
          <p className="auth-success">{success}</p>
        )}

        <AuthButton>
          {loading ? "Creating Account..." : "Create Account"}
        </AuthButton>

        <p className="auth-switch">
          Already have an account?
          <Link to="/login"> Sign in</Link>
        </p>

      </form>
    </Temp>
  );
}

export default Register;
