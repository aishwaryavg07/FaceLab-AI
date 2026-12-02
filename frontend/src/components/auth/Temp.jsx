
import {
  ScanFace,
  ShieldCheck,
  Sparkles
} from "lucide-react";

function Temp({ children, title, subtitle }) {
  return (
    <div className="auth-container">

      <section className="auth-visual">

        <nav className="brand">
          <div className="brand-icon">
            <ScanFace size={25} />
          </div>

          <span>
            FaceLab <strong>AI</strong>
          </span>
        </nav>

        <div className="visual-content">

          <div className="visual-badge">
            <Sparkles size={15} />
            Intelligent Identity Platform
          </div>

          <h1>
            Your Identity.
            <br />
            <span>Reimagined.</span>
          </h1>

          <p>
            Experience intelligent face verification,
            secure attendance management and AI-powered
            document assistance in one platform.
          </p>

          <div className="visual-features">

            <div>
              <ShieldCheck size={20} />
              <span>Secure Identity Verification</span>
            </div>

            <div>
              <ScanFace size={20} />
              <span>Advanced Face Recognition</span>
            </div>

            <div>
              <Sparkles size={20} />
              <span>AI-Powered Intelligence</span>
            </div>

          </div>
        </div>

        <div className="visual-footer">
          © 2026 FaceLab AI. All rights reserved.
        </div>

      </section>

      <section className="auth-panel">

        <div className="auth-card">

          <div className="mobile-brand">
            <ScanFace size={27} />
            FaceLab <strong>AI</strong>
          </div>

          <div className="auth-heading">
            <h2>{title}</h2>
            <p>{subtitle}</p>
          </div>

          {children}

        </div>

      </section>

    </div>
  );
}

export default Temp;
