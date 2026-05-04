import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Home.css";
import bgImage from "../assets/Background Image.jpg";
import dashboardImage from "../assets/Graphics Image.jpg";
import icon1 from "../assets/Icon (1).jpg";
import icon2 from "../assets/Icon (2).jpg";
import icon3 from "../assets/Icon (3).jpg";
import icon4 from "../assets/Icon (4).jpg";
import icon5 from "../assets/Icon (5).jpg";
import icon6 from "../assets/Icon (6).jpg";
import videoImg from "../assets/Video.jpg";
import backgroundImg from "../assets/01.jpg";
import socialImg from "../assets/Image (1).jpg";
import blogImg2 from "../assets/Image (3).jpg";
import blogImg3 from "../assets/Image (4).jpg";
import blogImg4 from "../assets/Image (5).jpg";
import trialImg from "../assets/Image (6).jpg";
import useCountUp from "../hooks/useCountUp";

const logos = [
  { text: "▣ BRAND", className: "logo-brand" },
  { text: "Modern Home", className: "logo-modern" },
  { text: "V/S", className: "logo-vs" },
  { text: "Nature Home", className: "logo-nature" },
  { text: "CLASSIC", className: "logo-classic" },
];

const features = [
  { tag: "Publish",  title: "Save time by scheduling posts",          desc: "Building an enterprise doesn't need nightmare or cost your thousands. Felix is purpose built.", icon: icon1 },
  { tag: "Respond",  title: "All your conversations in one place",    desc: "Building an enterprise doesn't need nightmare or cost your thousands. Felix is purpose built.", icon: icon2 },
  { tag: "Automate", title: "Truly automate your social media",       desc: "Building an enterprise doesn't need nightmare or cost your thousands. Felix is purpose built.", icon: icon3 },
  { tag: "Monitor",  title: "Listen to what they say about you",      desc: "Building an enterprise doesn't need nightmare or cost your thousands. Felix is purpose built.", icon: icon4 },
  {                  title: "Detailed insights for your social media", desc: "Building an enterprise doesn't need nightmare or cost your thousands. Felix is purpose built.", icon: icon5 },
  {                  title: "Artificial Intelligence trained Team",    desc: "Building an enterprise doesn't need nightmare or cost your thousands. Felix is purpose built.", icon: icon6 },
];

const testimonials = [
  { name: "Mick G.", role: "Head of Sales and Marketing", rating: 4.5, photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80", text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry." },
  { name: "Sarah K.", role: "Digital Marketing Manager", rating: 5, photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80", text: "This platform transformed how we manage our social media presence." },
  { name: "James T.", role: "CEO, GrowthLab", rating: 5, photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80", text: "We went from spending hours on social media to automating our entire workflow." },
];

const blogs = [
  { image: blogImg2, date: "December 05, 2021", read: "3 Min Read", title: "Detailed insights for your social media", desc: "Lorem Ipsum is simply dummy text the printing and typesetting industry." },
  { image: blogImg3, date: "December 05, 2021", read: "3 Min Read", title: "New Device Invention for Digital Platform", desc: "Lorem Ipsum is simply dummy text the printing and typesetting industry." },
  { image: blogImg4, date: "December 05, 2021", read: "3 Min Read", title: "Business Strategy Make His Goal Achieve", desc: "Lorem Ipsum is simply dummy text the printing and typesetting industry." },
];

const steps = [
  { num: "01", title: "Create Content",  desc: "Write engaging posts and create content for your audience easily." },
  { num: "02", title: "Schedule Posts",  desc: "Plan and publish your content automatically at the best time." },
  { num: "03", title: "Analyze Results", desc: "Track performance and understand how your audience responds." },
  { num: "04", title: "Grow Your Brand", desc: "Scale your presence with data-driven insights and automation." },
];

// ── Animated stat used inside Home ──
const HomeStat = ({ end, suffix, label, blue }) => {
  const { count, ref } = useCountUp(end, 2200);
  const fmt = (n) => {
    if (n >= 1000000) return (n / 1000000).toFixed(1) + "m";
    if (n >= 1000) return (n / 1000).toFixed(0) + "k";
    return n.toString();
  };
  return (
    <div className="stat-item" ref={ref}>
      <span className={`stat-val${blue ? " stat-val--blue" : ""}`}>{fmt(count)}{suffix}</span>
      <span className="stat-label">{label}</span>
    </div>
  );
};

const Home = () => {
  const navigate = useNavigate();
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [email, setEmail] = useState("");

  const prevTest = () => setCurrentTestimonial((p) => (p === 0 ? testimonials.length - 1 : p - 1));
  const nextTest = () => setCurrentTestimonial((p) => (p === testimonials.length - 1 ? 0 : p + 1));

  return (
    <div className="home">

      {/* HERO */}
      <section className="hero" style={{ backgroundImage: `url(${bgImage})`, backgroundSize: "cover", backgroundPosition: "center" }}>
        <div className="hero-bg">
          <div className="hero-shape hero-shape-1" />
          <div className="hero-shape hero-shape-2" />
          <div className="hero-shape hero-shape-3" />
        </div>
        <br /><br />
        <div className="hero-content">
          <h1 className="hero-title">
            All In One Social Media Management
            <br />Solution For Businesses
          </h1>
          <p className="hero-sub">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
          <button className="btn-hero" onClick={() => navigate("/pricing")}>
            Create Free Account
          </button>
        </div>
        <center>
          <div className="hero-dashboard">
            <div className="dashboard-card exact-card">
              <img src={dashboardImage} alt="Dashboard" className="dashboard-preview-img" />
            </div>
          </div>
        </center>
      </section>
      <br /><br /><br /><br /><br /><br />

      {/* LOGOS */}
      <section className="logos-section">
        <div className="container">
          <div className="logos-strip">
            {logos.map((logo, i) => (
              <div key={i} className={`logo-item ${logo.className}`}>{logo.text}</div>
            ))}
          </div>
        </div>
      </section>

      {/* TOOL INTRO */}
      <section className="tool-section section">
        <div className="container tool-grid">
          <div className="tool-left">
            <h2 className="section-title tool-title">The Tool That <br />Feels Like a..</h2>
            <p className="tool-desc">Building an enterprise level site doesn't need nightmare or cost your thousands. Felix is purpose built for ease of use and complete flexibility.</p>
            <ul className="check-list">
              <li><span className="check">✓</span> Posting to social media, blogs, and messengers</li>
              <li><span className="check">✓</span> Working with images and videos</li>
              <li><span className="check">✓</span> The Future of Writing Blog Articles</li>
            </ul>
            <button className="btn-dark" style={{ marginTop: "32px" }} onClick={() => navigate("/blog")}>
              Get Started
            </button>
          </div>
          <div className="tool-right">
            <div className="single-image-box">
              <img src={require("../assets/Image.jpg")} alt="Tool Preview" className="single-tool-img" />
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features-section section" style={{ background: "#fff" }}>
        <div className="container">
          <h2 className="section-title">Simple, yet Powerful Features</h2>
          <div className="features-grid">
            {features.map((f, i) => (
              <div key={i} className={`feature-card card ${f.highlight ? "feature-card--highlight" : ""}`}>
                <span className="feature-tag">{f.tag}</span>
                <h3 className="feature-title">{f.title}</h3>
                <p className="feature-desc">{f.desc}</p>
                <div className="feature-footer">
                  <div className="feature-icon-box">
                    <img src={f.icon} alt="icon" className="feature-icon-img" />
                  </div>
                  <button
                    className={f.highlight ? "btn-primary" : "btn-link"}
                    style={{ fontSize: 14 }}
                    onClick={() => navigate("/pricing")}
                  >
                    Get Started
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="cta-banner" style={{ backgroundImage: `url(${backgroundImg})` }}>
        <div className="cta-inner">
          <div className="cta-content">
            <h2>Doing Everything <br />Yourself is Difficult</h2>
            <p>Crush your social goals. Again and again</p>
          </div>
          <br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br />
          <button className="btn-white" onClick={() => navigate("/contact")}>Contact Us</button>
        </div>
        <div className="cta-floating-image">
          <img src={videoImg} alt="Video Preview" className="cta-video-img" />
          <div className="video-badge">
            <span className="play-btn">▶</span>
            <div>
              <strong>Super Customizable</strong>
              <span>see our simple tutorial</span>
            </div>
          </div>
        </div>
        <br /><br /><br /><br /><br /><br />
      </section>
      <br /><br /><br /><br /><br /><br />

      {/* SOCIAL NETWORKS */}
      <section className="social-section section">
        <div className="container social-grid">
          <br /><br /><br />
          <div className="social-left">
            <h2 className="section-title" style={{ textAlign: "left" }}>
              Connect all the social<br />networks you love
            </h2>
            <p style={{ color: "#6B7280", lineHeight: 1.7, marginBottom: 24 }}>
              We currently support Facebook, Instagram, LinkedIn and Twitter.
            </p>
            <button className="btn-dark" onClick={() => navigate("/pricing")}>Get Started</button>
          </div>
          <div className="social-icons-box">
            <div className="social-image-wrapper">
              <img src={socialImg} alt="Social Networks" className="social-main-img" />
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="howit-section section">
        <div className="container howit-grid">
          <div className="howit-card">
            <h3>Our Working Process - How We Work For Our Customers</h3>
            <p>We currently support Facebook, Instagram, LinkedIn and Twitter. More to come.</p>
            <button className="btn-white-outline" onClick={() => navigate("/pricing")}>Get Started</button>
            <div className="howit-card-deco" />
          </div>
          <div className="howit-right">
            {steps.map((s) => (
              <div key={s.num} className="step-item">
                <span className={`step-num ${parseInt(s.num) % 2 === 0 ? "step-num--purple" : "step-num--dark"}`}>{s.num}</span>
                <h4 className="step-title">{s.title}</h4>
                <p className="step-desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonials-section section" style={{ background: "#fff" }}>
        <div className="container">
          <h2 className="section-title">Our Happy Family</h2>
          <div className="testimonial-carousel">
            <button className="carousel-btn carousel-btn--left" onClick={prevTest}>‹</button>
            <div className="testimonial-card">
              <div className="testimonial-avatar">
                <img src={testimonials[currentTestimonial].photo} alt={testimonials[currentTestimonial].name} className="avatar-photo" />
                <span className="quote-icon">❝</span>
              </div>
              <div className="testimonial-name">
                <strong>{testimonials[currentTestimonial].name}</strong>{", "}
                <span className="testimonial-role">{testimonials[currentTestimonial].role}</span>
              </div>
              <div className="testimonial-stars">
                {[0,1,2,3,4].map((i) => (
                  <span key={i} style={{ color: i < testimonials[currentTestimonial].rating ? "#F59E0B" : "#D1D5DB" }}>★</span>
                ))}
              </div>
              <p className="testimonial-text">{testimonials[currentTestimonial].text}</p>
            </div>
            <button className="carousel-btn carousel-btn--right" onClick={nextTest}>›</button>
          </div>
          <div className="testimonial-divider" />
        </div>

        {/* STATS — animated */}
        <div className="stats-section">
          <h2 className="stats-heading">
            Businesses all over the world trust <br />
            <span className="stats-heading">Buffer to build their brand</span>
          </h2>
          <div className="stats-grid">
            <HomeStat end={10}      suffix=" yrs" label="In Business"          blue />
            <HomeStat end={75000}   suffix="+"    label="Customers" />
            <HomeStat end={100000}  suffix="+"    label="Monthly Blog Readers" />
            <HomeStat end={1200000} suffix="+"    label="Social Followers" />
          </div>
          <div className="stats-join">
            <p>Join 160,000+ small businesses like yours</p>
            <button className="btn-dark" onClick={() => navigate("/pricing")}>Select a Plan</button>
          </div>
        </div>
      </section>

      {/* BLOG */}
      <section className="blog-section section">
        <div className="container">
          <div className="blog-header">
            <div>
              <h2 className="section-title" style={{ textAlign: "left", marginBottom: 8 }}>Latest News and Articles</h2>
              <p style={{ color: "#6B7280", fontSize: 14 }}>We currently support Facebook, Instagram, LinkedIn and Twitter.</p>
            </div>
          </div>
          <br />
          <div className="blog-grid">
            {blogs.map((b, i) => (
              <div key={i} className="blog-card">
                <div className="blog-img">
                  <img src={b.image} alt={b.title} className="blog-image" />
                </div>
                <div className="blog-body">
                  <div className="blog-meta"><span>{b.date}</span><span>{b.read}</span></div>
                  <h3 className="blog-title">{b.title}</h3>
                  <p className="blog-desc">{b.desc}</p>
                  <button className="blog-more" onClick={() => navigate("/blog")}>View More →</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FREE TRIAL CTA */}
      <section className="trial-section">
        <div className="trial-card">
          <div className="trial-left">
            <h2 className="trial-heading">Start your 7-day free trial</h2>
            <p className="trial-sub">Felix can help bring your dream website to life with ease.</p>
            <div className="trial-form">
              <input type="email" placeholder="Enter your Email" value={email} onChange={(e) => setEmail(e.target.value)} className="trial-input" />
              <button className="trial-btn" onClick={() => navigate("/pricing")}>Start</button>
            </div>
            <div className="trial-perks">
              <span><span className="perk-dot" />Free 7-day trial</span>
              <span><span className="perk-dot" />No credit card required</span>
              <span><span className="perk-dot" />Cancel anytime</span>
            </div>
          </div>
          <div className="trial-right">
            <div className="trial-image-box floating-image">
              <img src={trialImg} alt="Free Trial" className="trial-side-image" />
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;