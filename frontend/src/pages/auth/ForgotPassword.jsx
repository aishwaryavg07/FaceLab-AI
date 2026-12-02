
import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail } from "lucide-react";

import Temp from "../../components/auth/Temp";
import AuthInput from "../../components/auth/AuthInput";
import AuthButton from "../../components/auth/AuthButton";

function ForgotPassword() {

  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Password reset requested for:", email);

    alert("Password reset UI is ready! Email integration is next.");
  };

  return (
    <Temp
      title="Forgot password?"
      subtitle="Enter your registered email address to reset your password."
    >

      <form onSubmit={handleSubmit} className="auth-form">

        <AuthInput
          label="Email address"
          name="email"
          type="email"
          placeholder="you@example.com"
          icon={Mail}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <AuthButton>
          Continue
        </AuthButton>

        <p className="auth-switch">
          Remember your password?
          <Link to="/login"> Back to login</Link>
        </p>

      </form>

    </Temp>
  );
}

export default ForgotPassword;
