
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

function AuthInput({
  label,
  type = "text",
  placeholder,
  icon: Icon,
  name,
  value,
  onChange,
  required = true
}) {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";

  return (
    <div className="input-group">
      <label htmlFor={name}>{label}</label>

      <div className="input-wrapper">
        {Icon && <Icon size={18} className="input-icon" />}

        <input
          id={name}
          name={name}
          type={
            isPassword
              ? showPassword
                ? "text"
                : "password"
              : type
          }
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
        />

        {isPassword && (
          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
    </div>
  );
}

export default AuthInput;
