import { Link } from "react-router-dom";

const timeline = [
  {
    year: "1988",
    title: "The Beginning",
    desc: "At age 14, Michael begins his apprenticeship with master tailor Felix in the markets of Abia State, Nigeria.",
  },
  {
    year: "1992",
    title: "McKing's Fashions",
    desc: "Opens his first shop in the open markets of Nigeria with just a sewing machine and a table.",
  },
  {
    year: "2001",
    title: "Italian Journey",
    desc: "Moves to Italy, working in fashion houses across Sicily, Naples, Venice, and Padua.",
  },
  {
    year: "2009",
    title: "American Dream",
    desc: "Immigrates to the United States, building clientele across Michigan, Ohio, Arizona, Florida, Virginia, and North Carolina.",
  },
  {
    year: "2018",
    title: "Cary Studio",
    desc: "Opens the current Custom Design & Tailoring Studio in Cary, NC.",
  },
  {
    year: "2019",
    title: "NY Fashion Week",
    desc: "Selected to feature at New York Fashion Week (postponed due to COVID-19).",
  },
  {
    year: "Today",
    title: "Legacy Continues",
    desc: "36+ years of experience, serving clients nationwide with bespoke excellence.",
  },
];

export default function About() {
  return (
    <div>
      {/* Hero Section */}
      <section style={{
        background: 'var(--color-forest)',
        padding: '120px 40px 80px',
        textAlign: 'center',
      }}>
        <p className="label" style={{ color: 'var(--color-gold)', marginBottom: '16px' }}>Our Story</p>
        <h1 style={{ color: 'var(--color-cream)', marginBottom: '16px' }}>Meet Michael Iji</h1>
        <p style={{ color: 'rgba(245, 243, 240, 0.7)', maxWidth: '600px', margin: '0 auto' }}>
          36 years of mastery. Three continents. One unwavering commitment to excellence.
        </p>
      </section>

      {/* Main Story Section */}
      <section className="section section-cream">
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
            gap: '64px',
            alignItems: 'center',
          }}>
            {/* Image */}
            <div className="fade-in">
              <img 
                src="https://static.wixstatic.com/media/4e5b96_ca7cad165a3b4d188a47a23f8b7c0cd0~mv2.png"
                alt="Michael Iji"
                style={{
                  width: '100%',
                  borderRadius: '4px',
                  boxShadow: 'var(--shadow-xl)',
                }}
                onError={(e) => {
                  e.target.src = 'https://static.wixstatic.com/media/7e223b_bbc39325db97437cbe9186630d4891a3~mv2.png';
                }}
              />
            </div>

            {/* Story */}
            <div className="fade-in">
              <h2 style={{ marginBottom: '24px' }}>A Journey of Excellence</h2>
              <p style={{ marginBottom: '16px', lineHeight: 1.8 }}>
                Michael's passion for tailoring began at the young age of 14 when he started working apprentice for master tailor Felix in the markets of Abia State, Nigeria. 
                Nigerian tailors are renowned for their intricate pattern work and weaving skills, 
                and Michael quickly honed his craft under their guidance.
              </p>
              <p style={{ marginBottom: '16px', lineHeight: 1.8 }}>
                After completing his apprenticeship, Michael opened a small shop called McKing's Fashions 
                in the open markets of his hometown with just a sewing machine and a table. He started 
                with basic alterations and hemming but quickly began designing his own clothes.
              </p>
              <p style={{ marginBottom: '24px', lineHeight: 1.8 }}>
                In 2001, Michael moved to Italy and lived in several cities, including Sicily, Naples, 
                Venice, and Padua. During this time, he worked in several Italian fashion houses, 
                learning their techniques, styles, and patterns while incorporating them into his 
                own unique style of clothing design.
              </p>

              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                <span className="badge">Black-Owned</span>
                <span className="badge">Immigrant-Owned</span>
                <span className="badge">5-Star Rated</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="section section-dark">
        <div className="container">
          <div className="section-title fade-in" style={{ marginBottom: '64px' }}>
            <p className="label" style={{ color: 'var(--color-gold)', marginBottom: '8px' }}>The Journey</p>
            <h2 style={{ color: 'var(--color-cream)' }}>36 Years in the Making</h2>
          </div>

          <div style={{ position: 'relative' }}>
            {/* Vertical Line */}
            <div style={{
              position: 'absolute',
              left: '50%',
              top: 0,
              bottom: 0,
              width: '2px',
              background: 'rgba(201, 169, 98, 0.3)',
              transform: 'translateX(-50%)',
            }} />

            {timeline.map((item, i) => (
              <div 
                key={i}
                className="fade-in"
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr auto 1fr',
                  gap: '32px',
                  marginBottom: '48px',
                  alignItems: 'center',
                }}
              >
                {/* Left side */}
                <div style={{ 
                  textAlign: i % 2 === 0 ? 'right' : 'left',
                  order: i % 2 === 0 ? 1 : 3,
                }}>
                  {i % 2 === 0 && (
                    <div style={{
                      background: 'rgba(245, 243, 240, 0.05)',
                      border: '1px solid rgba(201, 169, 98, 0.2)',
                      padding: '24px',
                      borderRadius: '4px',
                    }}>
                      <h4 style={{ color: 'var(--color-gold)', marginBottom: '8px' }}>{item.title}</h4>
                      <p style={{ color: 'rgba(245, 243, 240, 0.7)', fontSize: '0.875rem' }}>{item.desc}</p>
                    </div>
                  )}
                </div>

                {/* Center dot */}
                <div style={{
                  order: 2,
                  width: '60px',
                  height: '60px',
                  background: 'var(--color-forest)',
                  border: '3px solid var(--color-gold)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'var(--font-display)',
                  fontSize: '0.875rem',
                  color: 'var(--color-gold)',
                  fontWeight: 600,
                  zIndex: 1,
                }}>
                  {item.year}
                </div>

                {/* Right side */}
                <div style={{ 
                  textAlign: i % 2 === 0 ? 'left' : 'right',
                  order: i % 2 === 0 ? 3 : 1,
                }}>
                  {i % 2 !== 0 && (
                    <div style={{
                      background: 'rgba(245, 243, 240, 0.05)',
                      border: '1px solid rgba(201, 169, 98, 0.2)',
                      padding: '24px',
                      borderRadius: '4px',
                    }}>
                      <h4 style={{ color: 'var(--color-gold)', marginBottom: '8px' }}>{item.title}</h4>
                      <p style={{ color: 'rgba(245, 243, 240, 0.7)', fontSize: '0.875rem' }}>{item.desc}</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tessitura Monti Section */}
      <section className="section section-cream">
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
            gap: '64px',
            alignItems: 'center',
          }}>
            <div className="fade-in">
              <p className="label" style={{ color: 'var(--color-gold)', marginBottom: '16px' }}>Premium Partnership</p>
              <h2 style={{ marginBottom: '24px' }}>Tessitura Monti Fabrics</h2>
              <p style={{ marginBottom: '16px', lineHeight: 1.8 }}>
                Michael is incredibly personable and has built a close relationship with the management 
                team at Tessitura Monti, a high-end fabric mill that provides their exclusive textiles 
                to select larger companies such Ferragamo, Neiman Marcus, and Brooks Brothers.
              </p>
              <p style={{ marginBottom: '24px', lineHeight: 1.8 }}>
                Due to his impressive charisma, language fluency and history in Italy, he was able to 
                source fabric from Tessitura Monti, lived just a few paces from their fabric mill. 
                This makes Michael one of the few individual tailors in the world with direct access to 
                these premium Italian materials.
              </p>
              
              <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
                <img 
                  src="https://static.wixstatic.com/media/7e223b_a05d3c1ed6194336826e6de9a6d9884e~mv2.png" 
                  alt="Tessitura Monti"
                  style={{ height: '50px' }}
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              </div>
            </div>

            <div className="fade-in" style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '16px',
            }}>
              <img 
                src="https://static.wixstatic.com/media/7e223b_af78d1f4d2e445aba4d73b96023b564d~mv2.png"
                alt="Fabric swatch"
                style={{ width: '100%', borderRadius: '4px' }}
              />
              <img 
                src="https://static.wixstatic.com/media/7e223b_34077c124e20413ebcbb98e57459a1c6~mv2.png"
                alt="Fabric swatch"
                style={{ width: '100%', borderRadius: '4px' }}
              />
              <img 
                src="https://static.wixstatic.com/media/7e223b_256800dd465249dba110a5f91a5f3202~mv2.png"
                alt="Fabric swatch"
                style={{ width: '100%', borderRadius: '4px' }}
              />
              <img 
                src="https://static.wixstatic.com/media/7e223b_395e05995e8d484db23c6bdbcb806324~mv2.png"
                alt="Fabric swatch"
                style={{ width: '100%', borderRadius: '4px' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="section section-dark" style={{ textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ color: 'var(--color-cream)', marginBottom: '24px' }}>Visit Our Studio</h2>
          <p style={{ color: 'rgba(245, 243, 240, 0.7)', marginBottom: '32px' }}>
            1371 Southeast Maynard, Cary, North Carolina 27511
          </p>
          <div style={{ color: 'var(--color-cream)', marginBottom: '32px' }}>
            <p style={{ marginBottom: '8px' }}>
              <strong>Phone:</strong> (919) 694-5440
            </p>
            <p style={{ marginBottom: '8px' }}>
              <strong>Email:</strong> fashion@michaeliji.com
            </p>
            <p>
              <strong>Hours:</strong> Mon-Fri 10:00 AM - 6:30 PM
            </p>
          </div>
          <Link to="/register" className="btn btn-gold">
            Book Your Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
