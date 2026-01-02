import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../styles/App.css";

// Michael Iji actual product images
const products = [
  {
    id: 1,
    type: "Suit",
    name: "Bespoke Italian Suit",
    price: 299,
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80",
    description: "Custom-fit suit crafted with Tessitura Monti fabrics.",
  },
  {
    id: 2,
    type: "Shirt",
    name: "Custom Designer Shirt",
    price: 149,
    image: "https://static.wixstatic.com/media/0a695f_3b0a9542321d4188bf959ce172b634c3~mv2.jpg",
    description: "Signature shirt in premium Egyptian cotton.",
  },
  {
    id: 3,
    type: "Blazer",
    name: "Heritage Blazer",
    price: 249,
    image: "https://static.wixstatic.com/media/4e5b96_11eb78d281944e25a151625a2288961a~mv2.png",
    description: "Nigerian-Italian fusion design with unique patterns.",
  },
  {
    id: 4,
    type: "Accessories",
    name: "Double Bow Tie",
    price: 59,
    image: "https://static.wixstatic.com/media/0a695f_5daaccd2c7b34b9ca59286a9a9261519~mv2.jpg",
    description: "Handcrafted signature double bow tie.",
  },
  {
    id: 5,
    type: "Dress",
    name: "Floral Ladies Top",
    price: 179,
    image: "https://static.wixstatic.com/media/0a695f_efb1f422677c4aeab5a945f43e0b697d~mv2.jpg",
    description: "Elegant floral design for special occasions.",
  },
  {
    id: 6,
    type: "Shirt",
    name: "Floral Business Shirt",
    price: 159,
    image: "https://static.wixstatic.com/media/0a695f_122303be4e34410593d1c8b813b43dc1~mv2.jpg",
    description: "Bold floral pattern on premium fabric.",
  },
];

const badges = [
  'Black-Owned',
  'Immigrant-Owned', 
  'Non-Profit Backed',
];

const occasions = [
  { name: 'Wedding', icon: '💒', desc: 'Bespoke suits for your special day' },
  { name: 'Business', icon: '💼', desc: 'Professional attire that commands respect' },
  { name: 'Gala', icon: '✨', desc: 'Stand out at formal events' },
  { name: 'Everyday', icon: '🌟', desc: 'Elevated casual wear' },
];

const testimonials = [
  {
    name: "James K.",
    role: "Executive, Durham",
    text: "Michael's attention to detail is unmatched. My custom suit fits perfectly and I receive compliments every time I wear it.",
    rating: 5,
  },
  {
    name: "Sarah M.",
    role: "Attorney, Cary",
    text: "Finally found a tailor who understands professional women's fashion. The fitted blazer transformed my wardrobe.",
    rating: 5,
  },
  {
    name: "David R.",
    role: "Groom, Raleigh",
    text: "Michael and his team made my wedding day perfect. The suit was everything I imagined and more.",
    rating: 5,
  },
];

export default function Home({ user }) {
  const [cart, setCart] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 100);
  }, []);

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg">
          <img 
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1920&q=80" 
            alt="Luxury tailoring"
            style={{ filter: 'grayscale(30%)' }}
          />
        </div>
        <div className="hero-overlay" />
        
        <div className="hero-content">
          <div style={{ maxWidth: '800px' }}>
            {/* Badges */}
            <div 
              style={{
                display: 'flex',
                gap: '12px',
                marginBottom: '32px',
                flexWrap: 'wrap',
                opacity: loaded ? 1 : 0,
                transform: loaded ? 'translateY(0)' : 'translateY(20px)',
                transition: 'all 0.8s var(--ease-out-expo) 0.2s',
              }}
            >
              {badges.map((badge) => (
                <span key={badge} className="badge">
                  {badge}
                </span>
              ))}
            </div>

            {/* Main Headline */}
            <h1 
              className="display-xl"
              style={{
                color: 'var(--color-cream)',
                marginBottom: '24px',
                opacity: loaded ? 1 : 0,
                transform: loaded ? 'translateY(0)' : 'translateY(40px)',
                transition: 'all 1s var(--ease-out-expo) 0.3s',
              }}
            >
              <span style={{ display: 'block' }}>3 Decades of</span>
              <span style={{ 
                display: 'block',
                background: 'linear-gradient(135deg, var(--color-gold), var(--color-champagne))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>
                Milan Fashion
              </span>
              <span style={{ display: 'block', fontSize: '0.6em', fontWeight: 300, marginTop: '8px' }}>
                Distilled Into a Single Fit
              </span>
            </h1>

            {/* Subheadline */}
            <p 
              style={{
                fontSize: '1.125rem',
                color: 'rgba(245, 243, 240, 0.8)',
                maxWidth: '550px',
                marginBottom: '40px',
                lineHeight: 1.7,
                opacity: loaded ? 1 : 0,
                transform: loaded ? 'translateY(0)' : 'translateY(30px)',
                transition: 'all 1s var(--ease-out-expo) 0.5s',
              }}
            >
              Nigerian artistry meets Italian mastery. Bespoke suits starting at{' '}
              <span style={{ color: 'var(--color-gold)', fontWeight: 600 }}>$250</span>{' '}
              with financing. Ready in 3 days.
            </p>

            {/* CTA Buttons */}
            <div 
              style={{
                display: 'flex',
                gap: '16px',
                flexWrap: 'wrap',
                alignItems: 'center',
                opacity: loaded ? 1 : 0,
                transform: loaded ? 'translateY(0)' : 'translateY(30px)',
                transition: 'all 1s var(--ease-out-expo) 0.6s',
              }}
            >
              <Link to="/register" className="btn btn-gold">
                Book Consultation
              </Link>
              <Link to="/gallery" className="btn btn-secondary" style={{ 
                borderColor: 'var(--color-cream)', 
                color: 'var(--color-cream)' 
              }}>
                View Gallery
              </Link>
            </div>

            {/* Trust Indicators */}
            <div 
              style={{
                display: 'flex',
                gap: '40px',
                marginTop: '64px',
                paddingTop: '32px',
                borderTop: '1px solid rgba(245, 243, 240, 0.1)',
                opacity: loaded ? 1 : 0,
                transition: 'all 1s var(--ease-out-expo) 0.8s',
              }}
            >
              <div>
                <div style={{ 
                  fontFamily: 'var(--font-display)', 
                  fontSize: '2.5rem', 
                  fontWeight: 300,
                  color: 'var(--color-gold)',
                }}>36+</div>
                <div style={{ 
                  fontSize: '0.625rem', 
                  letterSpacing: '0.1em', 
                  textTransform: 'uppercase',
                  color: 'rgba(245, 243, 240, 0.6)',
                }}>Years Experience</div>
              </div>
              <div>
                <div style={{ 
                  fontFamily: 'var(--font-display)', 
                  fontSize: '2.5rem', 
                  fontWeight: 300,
                  color: 'var(--color-gold)',
                }}>5★</div>
                <div style={{ 
                  fontSize: '0.625rem', 
                  letterSpacing: '0.1em', 
                  textTransform: 'uppercase',
                  color: 'rgba(245, 243, 240, 0.6)',
                }}>Google Rating</div>
              </div>
              <div>
                <div style={{ 
                  fontFamily: 'var(--font-display)', 
                  fontSize: '2.5rem', 
                  fontWeight: 300,
                  color: 'var(--color-gold)',
                }}>3</div>
                <div style={{ 
                  fontSize: '0.625rem', 
                  letterSpacing: '0.1em', 
                  textTransform: 'uppercase',
                  color: 'rgba(245, 243, 240, 0.6)',
                }}>Day Turnaround</div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Order Badge */}
        <div 
          style={{
            position: 'absolute',
            top: '120px',
            right: '40px',
            background: 'var(--color-gold)',
            color: 'var(--color-forest)',
            padding: '16px 24px',
            transform: loaded ? 'rotate(3deg) scale(1)' : 'rotate(3deg) scale(0.8)',
            opacity: loaded ? 1 : 0,
            transition: 'all 0.8s var(--ease-out-expo) 0.9s',
            boxShadow: 'var(--shadow-lg)',
          }}
        >
          <div style={{ fontSize: '0.5rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '4px' }}>
            Pre-Order Online
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 500 }}>
            3 Clicks!
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="marquee">
        <div className="marquee-content">
          {['Tessitura Monti Fabrics', 'Made in Cary, NC', '36+ Years Experience', 'Black-Owned', 'Italian Craftsmanship', 'Nigerian Heritage', 'Bespoke Design', 'Premium Quality'].map((item, i) => (
            <span key={i} className="marquee-item">{item}</span>
          ))}
          {['Tessitura Monti Fabrics', 'Made in Cary, NC', '36+ Years Experience', 'Black-Owned', 'Italian Craftsmanship', 'Nigerian Heritage', 'Bespoke Design', 'Premium Quality'].map((item, i) => (
            <span key={`dup-${i}`} className="marquee-item">{item}</span>
          ))}
        </div>
      </div>

      {/* Welcome Message */}
      {user && (
        <div style={{
          background: 'var(--color-forest)',
          color: 'var(--color-cream)',
          padding: '20px',
          textAlign: 'center',
        }}>
          <p style={{ margin: 0 }}>
            Welcome back, <strong style={{ color: 'var(--color-gold)' }}>{user.email}</strong>! 
            Earn credits with our <Link to="/referral" style={{ color: 'var(--color-gold)' }}>referral program</Link>.
          </p>
        </div>
      )}

      {/* Products Section */}
      <section className="section section-cream">
        <div className="container">
          <div className="section-title fade-in">
            <p className="label" style={{ color: 'var(--color-gold)', marginBottom: '8px' }}>Our Collection</p>
            <h2>Bespoke Creations</h2>
            <p>Each piece is crafted with precision using premium Tessitura Monti fabrics from Italy.</p>
          </div>

          <div className="products-grid">
            {products.map((product) => (
              <div key={product.id} className="product-card fade-in">
                <div style={{ overflow: 'hidden' }}>
                  <img
                    src={product.image}
                    alt={product.name}
                    onError={(e) => {
                      e.target.src = `https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80`;
                    }}
                  />
                </div>
                <div className="product-card-content">
                  <span className="label" style={{ color: 'var(--color-slate)' }}>{product.type}</span>
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  <div className="price">${product.price}</div>
                  <button onClick={() => addToCart(product)} className="btn btn-primary">
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Occasions Section */}
      <section className="section section-dark">
        <div className="container">
          <div className="section-title fade-in">
            <p className="label" style={{ color: 'var(--color-gold)', marginBottom: '8px' }}>Perfect For</p>
            <h2 style={{ color: 'var(--color-cream)' }}>Every Occasion</h2>
            <p style={{ color: 'rgba(245, 243, 240, 0.7)' }}>From boardrooms to ballrooms, we've got you covered.</p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '24px',
            marginTop: '48px',
          }}>
            {occasions.map((occ, i) => (
              <div key={i} className="card fade-in" style={{
                background: 'rgba(245, 243, 240, 0.05)',
                border: '1px solid rgba(201, 169, 98, 0.2)',
                textAlign: 'center',
                padding: '40px 24px',
              }}>
                <div style={{ fontSize: '3rem', marginBottom: '16px' }}>{occ.icon}</div>
                <h3 style={{ color: 'var(--color-gold)', marginBottom: '8px' }}>{occ.name}</h3>
                <p style={{ color: 'rgba(245, 243, 240, 0.7)', fontSize: '0.875rem' }}>{occ.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section section-cream">
        <div className="container">
          <div className="section-title fade-in">
            <p className="label" style={{ color: 'var(--color-gold)', marginBottom: '8px' }}>Testimonials</p>
            <h2>What Our Clients Say</h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '32px',
            marginTop: '48px',
          }}>
            {testimonials.map((test, i) => (
              <div key={i} className="card fade-in" style={{ padding: '32px' }}>
                <div style={{ color: 'var(--color-gold)', marginBottom: '16px' }}>
                  {'★'.repeat(test.rating)}
                </div>
                <p style={{ 
                  fontStyle: 'italic', 
                  marginBottom: '24px',
                  fontSize: '1rem',
                  lineHeight: 1.7,
                }}>
                  "{test.text}"
                </p>
                <div>
                  <strong style={{ color: 'var(--color-forest)' }}>{test.name}</strong>
                  <br />
                  <span style={{ color: 'var(--color-slate)', fontSize: '0.875rem' }}>{test.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cart Section */}
      <section className="section" style={{ background: 'var(--color-pearl)' }}>
        <div className="container">
          <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
            <h2 style={{ marginBottom: '24px' }}>Your Cart ({cart.length} items)</h2>

            {cart.length === 0 ? (
              <p style={{ color: 'var(--color-slate)' }}>Your cart is empty. Add some items above!</p>
            ) : (
              <>
                <ul style={{ listStyle: 'none', padding: 0, marginBottom: '24px' }}>
                  {cart.map((item, idx) => (
                    <li
                      key={idx}
                      style={{
                        padding: '16px 0',
                        borderBottom: '1px solid var(--color-pearl)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <span>{item.name}</span>
                      <span style={{ color: 'var(--color-gold)', fontWeight: 600 }}>${item.price}</span>
                    </li>
                  ))}
                </ul>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingTop: '16px',
                  borderTop: '2px solid var(--color-forest)',
                }}>
                  <span style={{ fontSize: '1.25rem', fontWeight: 600 }}>Total</span>
                  <span style={{ 
                    fontSize: '1.5rem', 
                    fontWeight: 600, 
                    color: 'var(--color-gold)',
                    fontFamily: 'var(--font-display)',
                  }}>
                    ${cart.reduce((sum, item) => sum + item.price, 0)}
                  </span>
                </div>
                <button className="btn btn-gold" style={{ width: '100%', marginTop: '24px' }}>
                  Proceed to Checkout
                </button>
              </>
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section section-dark" style={{ textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ color: 'var(--color-cream)', marginBottom: '16px' }}>Ready to Transform Your Wardrobe?</h2>
          <p style={{ color: 'rgba(245, 243, 240, 0.7)', marginBottom: '32px', maxWidth: '500px', margin: '0 auto 32px' }}>
            Book your consultation today and experience the art of bespoke tailoring.
          </p>
          <Link to="/register" className="btn btn-gold">
            Schedule Your Fitting
          </Link>
        </div>
      </section>
    </div>
  );
}
