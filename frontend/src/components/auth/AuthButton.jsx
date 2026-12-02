
import { ArrowRight, LoaderCircle } from "lucide-react";

function AuthButton({ children, loading = false }) {
  return (
    <button
      className="auth-submit"
      type="submit"
      disabled={loading}
    >
      {loading ? (
        <LoaderCircle className="spinner" size={19} />
      ) : (
        <>
          {children}
          <ArrowRight size={19} />
        </>
      )}
    </button>
  );
}

export default AuthButton;
