import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/App.css";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    // Demo login logic
    if (email === "admin@michaeliji.com" && password === "admin123") {
      onLogin({ email, role: "admin", credits: 0 });
    } else if (email.includes("@")) {
      onLogin({ email, role: "customer", credits: 0 });
    } else {
      setError("Invalid credentials. Try any email for customer, or admin@michaeliji.com / admin123 for admin.");
    }
  };

  return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 20px' }}>
      <div className="card" style={{ maxWidth: '450px', width: '100%' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h2 style={{ marginBottom: '8px' }}>Welcome Back</h2>
          <p style={{ color: 'var(--color-slate)' }}>Sign in to your Michael Iji account</p>
        </div>

        {/* Error Message */}
        {error && (
          <div style={{
            background: 'rgba(220, 53, 69, 0.1)',
            color: '#dc3545',
            padding: '12px 16px',
            borderRadius: '4px',
            marginBottom: '24px',
            fontSize: '0.875rem',
          }}>
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '8px', 
              fontSize: '0.875rem',
              fontWeight: 500,
            }}>
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              style={{ width: '100%' }}
            />
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '8px', 
              fontSize: '0.875rem',
              fontWeight: 500,
            }}>
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              style={{ width: '100%' }}
            />
          </div>

          <button type="submit" className="btn btn-gold" style={{ width: '100%' }}>
            Sign In
          </button>
        </form>

        {/* Divider */}
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          margin: '24px 0',
          color: 'var(--color-slate)',
          fontSize: '0.875rem',
        }}>
          <div style={{ flex: 1, height: '1px', background: 'var(--color-pearl)' }} />
          <span style={{ padding: '0 16px' }}>or</span>
          <div style={{ flex: 1, height: '1px', background: 'var(--color-pearl)' }} />
        </div>

        {/* Register Link */}
        <div style={{ textAlign: 'center' }}>
          <p style={{ color: 'var(--color-slate)', marginBottom: '12px' }}>
            Don't have an account?
          </p>
          <Link to="/register" className="btn btn-secondary" style={{ width: '100%' }}>
            Create Account
          </Link>
        </div>

        {/* Demo Info */}
        <div style={{
          marginTop: '32px',
          padding: '16px',
          background: 'var(--color-pearl)',
          borderRadius: '4px',
          fontSize: '0.75rem',
          color: 'var(--color-slate)',
        }}>
          <strong>Demo Credentials:</strong><br />
          Admin: admin@michaeliji.com / admin123<br />
          Customer: Any email / any password
        </div>
      </div>
    </div>
  );
}
