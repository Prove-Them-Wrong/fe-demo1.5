import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import "../styles/headerstyles.css";

export default function Navbar({ isLoggedIn, isAdmin, handleLogout }) {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar" style={{
      background: scrolled ? 'rgba(27, 39, 31, 0.98)' : 'var(--color-forest)',
      backdropFilter: scrolled ? 'blur(10px)' : 'none',
      transition: 'all 0.3s ease',
    }}>
      {/* Brand */}
      <Link to="/" className="navbar-brand">
        MICHAEL <span>IJI</span>
      </Link>

      {/* Navigation Links */}
      <div className="navbar-links">
        <Link to="/" style={{ 
          color: isActive('/') ? 'var(--color-gold)' : 'var(--color-cream)',
        }}>
          Home
        </Link>

        <Link to="/gallery" style={{ 
          color: isActive('/gallery') ? 'var(--color-gold)' : 'var(--color-cream)',
        }}>
          Gallery
        </Link>

        <Link to="/about" style={{ 
          color: isActive('/about') ? 'var(--color-gold)' : 'var(--color-cream)',
        }}>
          About
        </Link>

        <Link to="/search" style={{ 
          color: isActive('/search') ? 'var(--color-gold)' : 'var(--color-cream)',
        }}>
          Search
        </Link>

        {isLoggedIn ? (
          <>
            <Link to="/referral" style={{ 
              color: isActive('/referral') ? 'var(--color-gold)' : 'var(--color-cream)',
            }}>
              Referrals
            </Link>

            {isAdmin && (
              <Link to="/admin-crm" style={{ 
                color: isActive('/admin-crm') ? 'var(--color-gold)' : 'var(--color-cream)',
              }}>
                Admin CRM
              </Link>
            )}

            <button
              onClick={handleLogout}
              className="btn btn-gold"
              style={{
                padding: '10px 20px',
                fontSize: '0.75rem',
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ 
              color: isActive('/login') ? 'var(--color-gold)' : 'var(--color-cream)',
            }}>
              Login
            </Link>

            <Link to="/register">
              <button 
                className="btn btn-gold"
                style={{
                  padding: '10px 20px',
                  fontSize: '0.75rem',
                }}
              >
                Register
              </button>
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
