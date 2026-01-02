import { Link } from "react-router-dom";
import "../styles/App.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        {/* Brand Column */}
        <div className="footer-col">
          <h4 style={{ 
            fontFamily: 'var(--font-display)', 
            fontSize: '1.5rem',
            color: 'var(--color-cream)',
            marginBottom: '16px',
          }}>
            MICHAEL <span style={{ color: 'var(--color-gold)' }}>IJI</span>
          </h4>
          <p style={{ color: 'rgba(245, 243, 240, 0.6)', fontSize: '0.875rem', lineHeight: 1.7 }}>
            Custom Design & Tailoring Studio. 36+ years of bespoke excellence. 
            Nigerian artistry meets Italian mastery.
          </p>
          <div style={{ marginTop: '24px', display: 'flex', gap: '12px' }}>
            <span className="badge" style={{ fontSize: '0.5rem', padding: '4px 8px' }}>Black-Owned</span>
            <span className="badge" style={{ fontSize: '0.5rem', padding: '4px 8px' }}>Immigrant-Owned</span>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-col">
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/about">About</Link>
          <Link to="/search">Search</Link>
        </div>

        {/* Services */}
        <div className="footer-col">
          <h4>Services</h4>
          <a href="#suits">Custom Suits</a>
          <a href="#shirts">Designer Shirts</a>
          <a href="#alterations">Alterations</a>
          <a href="#accessories">Accessories</a>
          <a href="#womens">Women's Wear</a>
        </div>

        {/* Contact */}
        <div className="footer-col">
          <h4>Contact</h4>
          <p style={{ color: 'rgba(245, 243, 240, 0.7)', fontSize: '0.875rem', marginBottom: '8px' }}>
            1371 Southeast Maynard<br />
            Cary, NC 27511
          </p>
          <a href="tel:+19196945440">(919) 694-5440</a>
          <a href="mailto:fashion@michaeliji.com">fashion@michaeliji.com</a>
          <p style={{ color: 'rgba(245, 243, 240, 0.5)', fontSize: '0.75rem', marginTop: '16px' }}>
            Mon-Fri: 10am - 6:30pm
          </p>
        </div>

        {/* Social */}
        <div className="footer-col">
          <h4>Follow Us</h4>
          <a href="https://www.instagram.com/michaelijifashion/" target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
          <a href="https://www.facebook.com/michaelijifashion" target="_blank" rel="noopener noreferrer">
            Facebook
          </a>
          <a href="https://www.youtube.com/c/MichaelIji" target="_blank" rel="noopener noreferrer">
            YouTube
          </a>
          <a href="https://www.linkedin.com/in/michael-iji-b94228a2/" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Michael Iji Custom Design & Tailoring Studio. All rights reserved.</p>
        <p style={{ marginTop: '8px' }}>
          <a href="https://www.michaeliji.com" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-gold)' }}>
            www.michaeliji.com
          </a>
        </p>
      </div>
    </footer>
  );
}
