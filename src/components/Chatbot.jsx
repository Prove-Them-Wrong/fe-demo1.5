import { useState } from "react";

const responses = {
  "what are your return policies?":
    "We offer alterations to ensure perfect fit. Since all items are custom-made, we work with you until you're completely satisfied.",
  "how do i measure for tailoring?":
    "We recommend booking an in-person consultation at our Cary studio. Michael will take precise measurements to ensure the perfect fit.",
  "shipping time?":
    "Most custom pieces are ready within 3 days! Complex items may take 1-2 weeks.",
  "what fabrics do you use?":
    "We use premium Tessitura Monti fabrics from Italy — the same materials used by Ferragamo, Neiman Marcus, and Brooks Brothers.",
  "pricing":
    "Bespoke suits start at $250 with financing available. Custom shirts from $99. Book a consultation for a detailed quote!",
  "hours":
    "We're open Monday through Friday, 10:00 AM to 6:30 PM. Closed on weekends.",
  "location":
    "Our studio is at 1371 Southeast Maynard, Cary, NC 27511. Call (919) 694-5440 to schedule.",
  default:
    "Thanks for your question! For detailed inquiries, please call us at (919) 694-5440 or email fashion@michaeliji.com.",
};

export default function Chatbot({ onClose }) {
  const [messages, setMessages] = useState([
    { text: "Welcome to Michael Iji! How can I help you today?", from: "bot" }
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    setMessages((prev) => [...prev, { text: userMessage, from: "user" }]);

    // Find matching response
    const lowerInput = userMessage.toLowerCase();
    let reply = responses.default;
    
    for (const [key, value] of Object.entries(responses)) {
      if (key !== 'default' && lowerInput.includes(key.split(' ')[0])) {
        reply = value;
        break;
      }
    }

    // Check for keywords
    if (lowerInput.includes('price') || lowerInput.includes('cost') || lowerInput.includes('how much')) {
      reply = responses.pricing;
    } else if (lowerInput.includes('hour') || lowerInput.includes('open') || lowerInput.includes('time')) {
      reply = responses.hours;
    } else if (lowerInput.includes('where') || lowerInput.includes('address') || lowerInput.includes('location')) {
      reply = responses.location;
    } else if (lowerInput.includes('fabric') || lowerInput.includes('material')) {
      reply = responses["what fabrics do you use?"];
    } else if (lowerInput.includes('measure') || lowerInput.includes('size') || lowerInput.includes('fit')) {
      reply = responses["how do i measure for tailoring?"];
    } else if (lowerInput.includes('ship') || lowerInput.includes('deliver') || lowerInput.includes('ready')) {
      reply = responses["shipping time?"];
    } else if (lowerInput.includes('return') || lowerInput.includes('refund')) {
      reply = responses["what are your return policies?"];
    }

    setTimeout(() => {
      setMessages((prev) => [...prev, { text: reply, from: "bot" }]);
    }, 500);

    setInput("");
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <div className="chatbot-container">
      {/* Header */}
      <div className="chatbot-header">
        <div style={{
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          background: 'var(--color-gold)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--color-forest)',
          fontFamily: 'var(--font-display)',
          fontWeight: 600,
        }}>
          M
        </div>
        <div style={{ flex: 1 }}>
          <h3 style={{ margin: 0 }}>Michael Iji Studio</h3>
          <span style={{ fontSize: '0.75rem', opacity: 0.7 }}>Ask us anything!</span>
        </div>
        <button 
          onClick={onClose}
          style={{
            background: 'transparent',
            border: 'none',
            color: 'var(--color-cream)',
            fontSize: '1.25rem',
            cursor: 'pointer',
          }}
        >
          ✕
        </button>
      </div>

      {/* Messages */}
      <div className="chatbot-messages">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`chat-message ${msg.from}`}
          >
            {msg.text}
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div style={{
        padding: '12px 16px',
        borderTop: '1px solid var(--color-pearl)',
        display: 'flex',
        gap: '8px',
        flexWrap: 'wrap',
      }}>
        {['Pricing', 'Hours', 'Location'].map((q) => (
          <button
            key={q}
            onClick={() => {
              setInput(q);
              setTimeout(() => handleSend(), 100);
            }}
            style={{
              padding: '6px 12px',
              background: 'var(--color-pearl)',
              border: 'none',
              borderRadius: '16px',
              fontSize: '0.75rem',
              cursor: 'pointer',
            }}
          >
            {q}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="chatbot-input">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Ask a question..."
        />
        <button 
          onClick={handleSend}
          className="btn btn-gold"
          style={{ padding: '12px 20px' }}
        >
          Send
        </button>
      </div>
    </div>
  );
}
