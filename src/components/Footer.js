import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaInstagram, FaFacebookF, FaTwitter, FaPinterestP } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const navigate = useNavigate();

  return (
    <footer className="footer">

      <div className="footer-topbar">
        <div className="container footer-topbar-inner">
          <div className="footer-logo" onClick={() => navigate('/')}>
            <div className="footer-logo-dots">
              <span className="dot dot-blue"></span>
              <span className="dot dot-purple"></span>
            </div>
            <span className="footer-logo-text">Technologycal</span>
          </div>
          <button className="footer-case-btn" onClick={() => navigate('/blog')}>
            See our Case Studies
          </button>
        </div>
      </div>

      
      <div className="footer-divider" />

      
      <div className="container footer-main">

    
        <div className="footer-resources">
          <h4 className="footer-col-title">Resources</h4>
          <div className="footer-resources-cols">
            <ul>
              {[
                { label: 'Home',           path: '/'        },
                { label: 'About',          path: '/about'   },
                { label: 'Contact',        path: '/contact' },
                { label: 'Blog',           path: '/blog'    },
                { label: 'Blog Post',      path: '/blog'    },
                { label: 'Pricing',        path: '/pricing' },
                { label: 'Pricing Single', path: '/pricing' },
              ].map(item => (
                <li key={item.label}>
                  <button onClick={() => navigate(item.path)}>{item.label}</button>
                </li>
              ))}
            </ul>
            <ul>
              {[
                { label: 'Blog',           path: '/blog'       },
                { label: 'Blog Post',      path: '/blog'       },
                { label: 'Careers',        path: '/career'     },
                { label: 'Why choose us',  path: '/about'      },
                { label: 'Case studies',   path: '/case-study' },
              ].map(item => (
                <li key={item.label}>
                  <button onClick={() => navigate(item.path)}>{item.label}</button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-v-divider" />

        <div className="footer-utility">
          <h4 className="footer-col-title">Utility Pages</h4>
          <ul>
            {['Start here', 'Style guide', 'Password protected', '404 Not found', 'Licenses', 'Changelog'].map(item => (
              <li key={item}><button>{item}</button></li>
            ))}
          </ul>
        </div>

        <div className="footer-v-divider" />

        <div className="footer-pricing-card">
          <div className="fp-tag">Popular</div>

          <div className="fp-plan">
            Startup <span className="fp-price">$<strong>25</strong></span>
          </div>

          <div className="fp-divider" />

          <ul className="fp-features">
            <li><span className="fp-check">✓</span> 3 Social Set</li>
            <li><span className="fp-check">✓</span> <span className="fp-highlight">150 posts</span> per social</li>
            <li><span className="fp-check">✓</span> 5 users</li>
            <li><span className="fp-check">✓</span> Phone <span className="fp-highlight">Support</span></li>
            <li><span className="fp-check">✓</span> Planning & publishing</li>
            <li><span className="fp-check">✓</span> Analytics tools</li>
          </ul>

          <button className="fp-btn" onClick={() => navigate('/pricing')}>
            Choose Plan
          </button>
        </div>

      </div>

      <div className="footer-divider" />

    
      <div className="container footer-bottom">
        <p>Copyright © Technologycal | Designed by <strong>VictorFlow</strong> Templates - Powered by <strong>Webflow</strong></p>
        <div className="footer-bottom-socials">
          <FaInstagram />
          <FaFacebookF className="fb" />
          <FaTwitter />
          <FaPinterestP />
        </div>
      </div>

    </footer>
  );
};

export default Footer;