import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from "react-router-dom";
import './Navbar.css';

const Navbar = ({ user, setUser }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll(); // ← page load-லேயே check பண்ணும்
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  const navLinks = [
    { path: '/',           label: 'Home'       },
    { path: '/features',   label: 'Features'   },
    { path: '/about',      label: 'About'      },
    { path: '/career',     label: 'Career'     },
    { path: '/case-study', label: 'Case Study' },
    { path: '/pricing',    label: 'Pricing'    },
    { path: '/blog',       label: 'Blog'       },
    { path: '/contact',    label: 'Contact'    },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">

        {/* LOGO */}
        <div className="nav-logo" onClick={() => navigate("/")}>
          <div className="logo-icon">
            <span className="dot dot-blue"></span>
            <span className="dot dot-purple"></span>
          </div>
          <span className="logo-text">Technologycal</span>
        </div>

        {/* NAV LINKS */}
        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {navLinks.map(link => (
            <li key={link.path}>
              <Link
                to={link.path}
                className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* ACTIONS
        <div className="nav-actions">
          {user ? (
            <>
              <span className="nav-username">👤 {user.name}</span>
              <button className="btn-signout" onClick={handleLogout}>Sign Out</button>
            </>
          ) : (
            <button className="btn-signin" onClick={() => navigate("/signin")}>
              Sign In
            </button>
          )}
          <button className="btn-avatar">
            <span>🛒</span>
          </button>
        </div> */}

        {/* MOBILE HAMBURGER */}
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span></span><span></span><span></span>
        </button>

      </div>
    </nav>
  );
};

export default Navbar;