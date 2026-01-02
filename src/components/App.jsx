import { useState, useEffect } from "react";
import {
  BrowserRouter,
  Route,
  Routes,
  Navigate,
} from "react-router-dom";
import "../styles/App.css";

import Home from "./Home";
import Login from "./Login";
import Register from "./Register";
import Referral from "./Referral";
import AdminCRM from "./AdminCRM";
import Navbar from "./Navbar";
import Chatbot from "./Chatbot";
import ClientProfile from "./ClientProfile";
import { SearchRoute } from "./Searchroute";
import Gallery from "./Gallery";
import About from "./About";
import Footer from "./Footer";

import { initialCrmData } from "../data/crmData";

/* -----------------------------
   Types
--------------------------------*/

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [user, setUser] = useState(null);
  const [showChatbot, setShowChatbot] = useState(false);
  const [crmData, setCrmData] = useState(initialCrmData);
  const [loading, setLoading] = useState(true);
  const [sortOption, setSortOption] = useState("relevance");

  /* -----------------------------
     Load CRM data
  --------------------------------*/

  useEffect(() => {
    const storedCrm = localStorage.getItem("crmData");

    if (storedCrm) {
      try {
        const parsed = JSON.parse(storedCrm);
        setCrmData({
          ...initialCrmData,
          ...parsed,
          appointments:
            parsed.appointments ??
            initialCrmData.appointments ??
            [],
          activities:
            parsed.activities ??
            initialCrmData.activities ??
            [],
        });
      } catch (e) {
        console.error("Failed to parse CRM data:", e);
        setCrmData(initialCrmData);
      }
    } else {
      localStorage.setItem("crmData", JSON.stringify(initialCrmData));
      setCrmData(initialCrmData);
    }

    setLoading(false);
  }, []);

  /* -----------------------------
     Load user
  --------------------------------*/

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setIsLoggedIn(true);
        setUser(parsedUser);
        setIsAdmin(parsedUser.role === "admin");
      } catch (e) {
        console.error("Failed to parse stored user:", e);
      }
    }
  }, []);

  /* -----------------------------
     Scroll animations
  --------------------------------*/
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  /* -----------------------------
     Handlers
  --------------------------------*/

  const updateCrmData = (newData) => {
    localStorage.setItem("crmData", JSON.stringify(newData));
    setCrmData(newData);
  };

  const handleLogin = (userData) => {
    localStorage.setItem("user", JSON.stringify(userData));
    setIsLoggedIn(true);
    setUser(userData);
    setIsAdmin(userData.role === "admin");
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    setUser(null);
    setIsAdmin(false);
  };

  /* -----------------------------
     Loading
  --------------------------------*/

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        background: 'var(--color-cream)',
        fontFamily: 'var(--font-display)',
        fontSize: '1.5rem',
        color: 'var(--color-forest)',
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ 
            width: '60px', 
            height: '60px', 
            border: '3px solid var(--color-pearl)',
            borderTopColor: 'var(--color-gold)',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 20px',
          }} />
          Loading...
        </div>
        <style>{`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  /* -----------------------------
     Routes
  --------------------------------*/

  return (
    <BrowserRouter basename="/fe-demo1.5/">
      <div className="app">
        <Navbar
          isLoggedIn={isLoggedIn}
          isAdmin={isAdmin}
          handleLogout={handleLogout}
        />

        <main>
          <Routes>
            <Route
              path="/"
              element={<Home user={user} />}
            />

            <Route
              path="/gallery"
              element={<Gallery />}
            />

            <Route
              path="/about"
              element={<About />}
            />

            <Route
              path="/login"
              element={
                !isLoggedIn ? (
                  <Login onLogin={handleLogin} />
                ) : (
                  <Navigate to="/" />
                )
              }
            />

            <Route
              path="/search"
              element={
                <SearchRoute
                  sortOption={sortOption}
                  setSortOption={setSortOption}
                />
              }
            />

            <Route
              path="/register"
              element={
                !isLoggedIn ? (
                  <Register onRegister={handleLogin} />
                ) : (
                  <Navigate to="/" />
                )
              }
            />

            <Route
              path="/referral"
              element={
                isLoggedIn && user ? (
                  <Referral
                    user={user}
                    setUser={setUser}
                  />
                ) : (
                  <Navigate to="/login" />
                )
              }
            />

            <Route
              path="/admin-crm"
              element={
                isAdmin ? (
                  <AdminCRM
                    crmData={crmData}
                    updateCrmData={updateCrmData}
                  />
                ) : (
                  <Navigate to="/login" />
                )
              }
            />

            <Route
              path="/admin-crm/client/:id"
              element={
                isAdmin ? (
                  <ClientProfile
                    crmData={crmData}
                    updateCrmData={updateCrmData}
                  />
                ) : (
                  <Navigate to="/login" />
                )
              }
            />
          </Routes>
        </main>

        <Footer />

        {/* Chatbot Toggle */}
        <button
          onClick={() => setShowChatbot((s) => !s)}
          className="chatbot-toggle"
          aria-label={showChatbot ? "Close chat" : "Open chat"}
        >
          {showChatbot ? "✕" : "💬"}
        </button>

        {showChatbot && <Chatbot onClose={() => setShowChatbot(false)} />}
      </div>
    </BrowserRouter>
  );
}
