import { useState } from "react";

export default function Referral({ user, setUser }) {
  const [code] = useState(`REF-${user.email.split("@")[0].toUpperCase()}`);
  const [credits, setCredits] = useState(user.credits ?? 0);
  const [copied, setCopied] = useState(false);
  const [history] = useState([
    { date: '2024-12-15', friend: 'john@example.com', credits: 5, status: 'Completed' },
    { date: '2024-12-10', friend: 'sarah@example.com', credits: 5, status: 'Completed' },
  ]);

  const simulateReferral = () => {
    const newCredits = credits + 5;
    const updatedUser = { ...user, credits: newCredits };
    localStorage.setItem("user", JSON.stringify(updatedUser));
    setUser(updatedUser);
    setCredits(newCredits);
  };

  const copyCode = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ padding: '40px 20px', minHeight: '80vh' }}>
      <div className="container" style={{ maxWidth: '900px' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <p className="label" style={{ color: 'var(--color-gold)', marginBottom: '8px' }}>Rewards Program</p>
          <h1>Referral Program</h1>
          <p style={{ color: 'var(--color-slate)', maxWidth: '500px', margin: '16px auto 0' }}>
            Share the gift of bespoke tailoring and earn credits towards your next custom piece.
          </p>
        </div>

        {/* Stats Cards */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '24px',
          marginBottom: '48px',
        }}>
          <div className="card" style={{ textAlign: 'center', background: 'var(--color-forest)', color: 'var(--color-cream)' }}>
            <div style={{ 
              fontFamily: 'var(--font-display)', 
              fontSize: '3rem', 
              color: 'var(--color-gold)',
              marginBottom: '8px',
            }}>
              {credits}
            </div>
            <div style={{ fontSize: '0.875rem', opacity: 0.8 }}>Available Credits</div>
          </div>
          
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ 
              fontFamily: 'var(--font-display)', 
              fontSize: '3rem', 
              color: 'var(--color-forest)',
              marginBottom: '8px',
            }}>
              $5
            </div>
            <div style={{ fontSize: '0.875rem', color: 'var(--color-slate)' }}>Per Referral</div>
          </div>
          
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ 
              fontFamily: 'var(--font-display)', 
              fontSize: '3rem', 
              color: 'var(--color-forest)',
              marginBottom: '8px',
            }}>
              ∞
            </div>
            <div style={{ fontSize: '0.875rem', color: 'var(--color-slate)' }}>No Limit</div>
          </div>
        </div>

        {/* Referral Code Card */}
        <div className="card" style={{ marginBottom: '32px' }}>
          <h3 style={{ marginBottom: '24px' }}>Your Referral Code</h3>
          
          <div style={{
            display: 'flex',
            gap: '16px',
            alignItems: 'center',
            flexWrap: 'wrap',
          }}>
            <div style={{
              flex: 1,
              minWidth: '200px',
              padding: '20px 24px',
              background: 'var(--color-pearl)',
              fontFamily: 'var(--font-mono)',
              fontSize: '1.25rem',
              fontWeight: 600,
              letterSpacing: '0.05em',
              textAlign: 'center',
              color: 'var(--color-forest)',
            }}>
              {code}
            </div>
            <button 
              onClick={copyCode}
              className="btn btn-primary"
              style={{ minWidth: '120px' }}
            >
              {copied ? '✓ Copied!' : 'Copy Code'}
            </button>
          </div>

          <p style={{ 
            marginTop: '16px', 
            fontSize: '0.875rem', 
            color: 'var(--color-slate)',
          }}>
            Share this code with friends. When they make their first purchase, you both earn $5 in credits!
          </p>
        </div>

        {/* How It Works */}
        <div className="card" style={{ marginBottom: '32px' }}>
          <h3 style={{ marginBottom: '24px' }}>How It Works</h3>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '32px',
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{
                width: '48px',
                height: '48px',
                background: 'var(--color-gold)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 16px',
                fontWeight: 600,
                color: 'var(--color-forest)',
              }}>1</div>
              <h4 style={{ marginBottom: '8px' }}>Share Your Code</h4>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-slate)' }}>
                Send your unique code to friends and family
              </p>
            </div>

            <div style={{ textAlign: 'center' }}>
              <div style={{
                width: '48px',
                height: '48px',
                background: 'var(--color-gold)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 16px',
                fontWeight: 600,
                color: 'var(--color-forest)',
              }}>2</div>
              <h4 style={{ marginBottom: '8px' }}>They Order</h4>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-slate)' }}>
                They use your code at checkout
              </p>
            </div>

            <div style={{ textAlign: 'center' }}>
              <div style={{
                width: '48px',
                height: '48px',
                background: 'var(--color-gold)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 16px',
                fontWeight: 600,
                color: 'var(--color-forest)',
              }}>3</div>
              <h4 style={{ marginBottom: '8px' }}>You Both Earn</h4>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-slate)' }}>
                $5 credits for you and $5 off for them
              </p>
            </div>
          </div>
        </div>

        {/* Demo Button */}
        <div className="card" style={{ textAlign: 'center' }}>
          <h3 style={{ marginBottom: '16px' }}>Demo: Simulate a Referral</h3>
          <p style={{ color: 'var(--color-slate)', marginBottom: '24px' }}>
            Click the button below to simulate a friend using your referral code.
          </p>
          <button onClick={simulateReferral} className="btn btn-gold">
            Simulate Friend Referral (+5 Credits)
          </button>
        </div>

        {/* Referral History */}
        <div className="card" style={{ marginTop: '32px' }}>
          <h3 style={{ marginBottom: '24px' }}>Referral History</h3>
          
          {history.length === 0 ? (
            <p style={{ color: 'var(--color-slate)', textAlign: 'center' }}>
              No referrals yet. Share your code to get started!
            </p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Friend</th>
                  <th>Credits</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {history.map((item, i) => (
                  <tr key={i}>
                    <td>{item.date}</td>
                    <td>{item.friend}</td>
                    <td style={{ color: 'var(--color-gold)', fontWeight: 600 }}>+${item.credits}</td>
                    <td>
                      <span style={{
                        padding: '4px 12px',
                        background: 'rgba(40, 167, 69, 0.1)',
                        color: '#28a745',
                        borderRadius: '12px',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                      }}>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
