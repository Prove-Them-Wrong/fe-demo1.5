import { useState } from "react";
import "../styles/App.css";

const galleryImages = [
  {
    id: 1,
    src: "https://static.wixstatic.com/media/0a695f_3b0a9542321d4188bf959ce172b634c3~mv2.jpg",
    title: "Light Blue Plaid Shirt",
    category: "Shirts",
  },
  {
    id: 2,
    src: "https://static.wixstatic.com/media/4e5b96_11eb78d281944e25a151625a2288961a~mv2.png",
    title: "Blue Jacket with Seersucker Bowtie",
    category: "Suits",
  },
  {
    id: 3,
    src: "https://static.wixstatic.com/media/0a695f_5daaccd2c7b34b9ca59286a9a9261519~mv2.jpg",
    title: "Black and White Double Bow Tie",
    category: "Accessories",
  },
  {
    id: 4,
    src: "https://static.wixstatic.com/media/0a695f_efb1f422677c4aeab5a945f43e0b697d~mv2.jpg",
    title: "Floral Ladies Top",
    category: "Women",
  },
  {
    id: 5,
    src: "https://static.wixstatic.com/media/0a695f_122303be4e34410593d1c8b813b43dc1~mv2.jpg",
    title: "Floral Business Casual Shirt",
    category: "Shirts",
  },
  {
    id: 6,
    src: "https://static.wixstatic.com/media/0a695f_d2760fad4f544949b301543bec9961bf~mv2.jpg",
    title: "Red Floral on White Shirt",
    category: "Shirts",
  },
  {
    id: 7,
    src: "https://static.wixstatic.com/media/0a695f_ad5606b20336496a8c744e5b6a30b81f~mv2.png",
    title: "Double Bow Tie Copper Satin",
    category: "Accessories",
  },
  {
    id: 8,
    src: "https://static.wixstatic.com/media/0a695f_c3eb62e99ebe41648742f8e5227c1898~mv2.jpeg",
    title: "Designer Shirts Collection",
    category: "Shirts",
  },
  {
    id: 9,
    src: "https://static.wixstatic.com/media/7e223b_bbc39325db97437cbe9186630d4891a3~mv2.png",
    title: "Michael in Blue Jacket",
    category: "Suits",
  },
  {
    id: 10,
    src: "https://static.wixstatic.com/media/0a695f_259fd59a0d524188b8fe88a841a59e93~mv2.jpg",
    title: "Front Shop at Boutique",
    category: "Studio",
  },
  {
    id: 11,
    src: "https://static.wixstatic.com/media/0a695f_900d3e40be3643cb8df470876735eeef~mv2.jpg",
    title: "Dress Shirt on Mannequin",
    category: "Shirts",
  },
  {
    id: 12,
    src: "https://static.wixstatic.com/media/7e223b_af78d1f4d2e445aba4d73b96023b564d~mv2.png",
    title: "BREZZA ZEPHIR Fabric",
    category: "Fabrics",
  },
  {
    id: 13,
    src: "https://static.wixstatic.com/media/7e223b_34077c124e20413ebcbb98e57459a1c6~mv2.png",
    title: "BOEING POPELINE Fabric",
    category: "Fabrics",
  },
  {
    id: 14,
    src: "https://static.wixstatic.com/media/7e223b_256800dd465249dba110a5f91a5f3202~mv2.png",
    title: "BREZZA TWILL - MOGANO Fabric",
    category: "Fabrics",
  },
  {
    id: 15,
    src: "https://static.wixstatic.com/media/7e223b_395e05995e8d484db23c6bdbcb806324~mv2.png",
    title: "Blue and Tan Fabric Swatches",
    category: "Fabrics",
  },
];

const categories = ["All", "Shirts", "Suits", "Accessories", "Women", "Fabrics", "Studio"];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredImages = activeCategory === "All" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory);

  return (
    <div>
      {/* Hero Header */}
      <section style={{
        background: 'var(--color-forest)',
        padding: '120px 40px 80px',
        textAlign: 'center',
      }}>
        <p className="label" style={{ color: 'var(--color-gold)', marginBottom: '16px' }}>Our Work</p>
        <h1 style={{ color: 'var(--color-cream)', marginBottom: '16px' }}>Gallery</h1>
        <p style={{ color: 'rgba(245, 243, 240, 0.7)', maxWidth: '600px', margin: '0 auto' }}>
          Explore our collection of bespoke creations, from custom suits to handcrafted accessories.
        </p>
      </section>

      {/* Category Filter */}
      <section style={{
        background: 'var(--color-cream)',
        padding: '32px 40px',
        display: 'flex',
        justifyContent: 'center',
        gap: '16px',
        flexWrap: 'wrap',
        position: 'sticky',
        top: '80px',
        zIndex: 100,
        borderBottom: '1px solid var(--color-pearl)',
      }}>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            style={{
              padding: '10px 24px',
              background: activeCategory === cat ? 'var(--color-forest)' : 'transparent',
              color: activeCategory === cat ? 'var(--color-cream)' : 'var(--color-forest)',
              border: '2px solid var(--color-forest)',
              fontSize: '0.75rem',
              fontWeight: 600,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
            }}
          >
            {cat}
          </button>
        ))}
      </section>

      {/* Gallery Grid */}
      <section className="section section-cream">
        <div className="container">
          <div className="gallery-grid">
            {filteredImages.map((img) => (
              <div 
                key={img.id} 
                className="gallery-item fade-in"
                onClick={() => setSelectedImage(img)}
                style={{ cursor: 'pointer' }}
              >
                <img 
                  src={img.src} 
                  alt={img.title}
                  onError={(e) => {
                    e.target.src = `https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80`;
                  }}
                />
                <div className="gallery-item-overlay">
                  <div>
                    <span style={{ 
                      fontSize: '0.625rem', 
                      letterSpacing: '0.15em', 
                      textTransform: 'uppercase',
                      color: 'var(--color-gold)',
                      display: 'block',
                      marginBottom: '4px',
                    }}>
                      {img.category}
                    </span>
                    <span style={{ fontSize: '1rem', fontWeight: 500 }}>{img.title}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fabric Partners */}
      <section className="section section-dark">
        <div className="container" style={{ textAlign: 'center' }}>
          <p className="label" style={{ color: 'var(--color-gold)', marginBottom: '16px' }}>Premium Fabrics</p>
          <h2 style={{ color: 'var(--color-cream)', marginBottom: '24px' }}>Tessitura Monti Partnership</h2>
          <p style={{ color: 'rgba(245, 243, 240, 0.7)', maxWidth: '700px', margin: '0 auto 48px' }}>
            Michael Iji is one of the few individual tailors in the world with direct access to 
            Tessitura Monti fabrics — the same premium Italian materials used by Salvatore Ferragamo, 
            Neiman Marcus, and Brooks Brothers.
          </p>
          
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '48px',
            flexWrap: 'wrap',
          }}>
            <img 
              src="https://static.wixstatic.com/media/7e223b_a05d3c1ed6194336826e6de9a6d9884e~mv2.png" 
              alt="Tessitura Monti"
              style={{ height: '60px', opacity: 0.8 }}
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
            <img 
              src="https://static.wixstatic.com/media/7e223b_1ced793b6c2d4259ae7bc3043d3efcff~mv2.png" 
              alt="SICTESS"
              style={{ height: '60px', opacity: 0.8 }}
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div 
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.9)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 2000,
            padding: '40px',
          }}
          onClick={() => setSelectedImage(null)}
        >
          <div style={{ position: 'relative', maxWidth: '90vw', maxHeight: '90vh' }}>
            <img 
              src={selectedImage.src} 
              alt={selectedImage.title}
              style={{
                maxWidth: '100%',
                maxHeight: '80vh',
                objectFit: 'contain',
              }}
            />
            <div style={{
              textAlign: 'center',
              marginTop: '16px',
              color: 'var(--color-cream)',
            }}>
              <p className="label" style={{ color: 'var(--color-gold)', marginBottom: '8px' }}>
                {selectedImage.category}
              </p>
              <h3 style={{ color: 'var(--color-cream)' }}>{selectedImage.title}</h3>
            </div>
            <button
              onClick={() => setSelectedImage(null)}
              style={{
                position: 'absolute',
                top: '-40px',
                right: '0',
                background: 'transparent',
                border: 'none',
                color: 'var(--color-cream)',
                fontSize: '2rem',
                cursor: 'pointer',
              }}
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
