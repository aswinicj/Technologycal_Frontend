import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Features.css";
import img7 from "../assets/01.jpg";
import img8 from "../assets/Image (8).jpg";
import featureImg from "../assets/Image (11).jpg";
import planningImg from "../assets/Image (12).jpg";
import reportImg from "../assets/Image (13).jpg";
import icon7 from "../assets/Icon (10).jpg";
import icon8 from "../assets/Icon (11).jpg";
import icon9 from "../assets/Icon (12).jpg";
import useCountUp from "../hooks/useCountUp";

const testimonials = [
  {
    name: "Mick G.",
    role: "Head of Sales and Marketing",
    rating: 5,
    photo: require("../assets/Image (14).jpg"),
    text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
  },
  {
    name: "Sarah K.",
    role: "Digital Marketing Manager",
    rating: 5,
    photo: require("../assets/Image (14).jpg"),
    text: "This platform transformed how we manage our social media presence. The scheduling tools are intuitive and the analytics are incredibly detailed. Highly recommend for any business.",
  },
  {
    name: "James T.",
    role: "CEO, GrowthLab",
    rating: 5,
    photo: require("../assets/Image (14).jpg"),
    text: "We went from spending hours on social media to automating our entire workflow. The AI features are a game changer for our entire team.",
  },
];


const AnimatedStat = ({ end, suffix, label, duration }) => {
  const { count, ref } = useCountUp(end, duration || 2000);
  const fmt = (n) => {
    if (n >= 1000000) return (n / 1000000).toFixed(1) + "m";
    if (n >= 1000) return (n / 1000).toFixed(0) + "k";
    return n.toString();
  };
  return (
    <div className="feat-stat-item" ref={ref}>
      <h3>{fmt(count)}{suffix}</h3>
      <p>{label}</p>
    </div>
  );
};

export default function Features() {
  const navigate = useNavigate();
  const [current, setCurrent] = useState(0);
  const [animDir, setAnimDir] = useState("");

  const goTo = (dir) => {
    setAnimDir(dir);
    setTimeout(() => {
      setCurrent((prev) =>
        dir === "right"
          ? (prev + 1) % testimonials.length
          : (prev - 1 + testimonials.length) % testimonials.length
      );
      setAnimDir("");
    }, 220);
  };

  const t = testimonials[current];

  return (
    <div className="hero-wrapper">
      <link
        href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap"
        rel="stylesheet"
      />

      <section className="features-hero" style={{ backgroundImage: `url(${img7})` }}>
        <div className="features-hero-content">
          <h1 className="features-hero-title">
            Easily Schedule
            <br />
            Your Social Media Posts
          </h1>
         
        </div>
        <div className="features-dashboard">
          <div className="features-dashboard-card">
            <img src={img8} alt="Dashboard" className="features-dashboard-img" />
          </div>
        </div><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/>
      </section>

      {/* ── FEATURES SPLIT ── */}
      <section className="features-section">
        <div className="features-left">
          <img src={featureImg} alt="Features" className="feature-main-img" />
        </div>
        <div className="features-right">
          <h2>All your social media <br />accounts at one place</h2>
          <p>
            Building an enterprise level site doesn't need nightmare or cost you
            thousands. Felix is purpose built for ease of use and complexity to
            create even the most powerful of products.
          </p>
          <div className="feature-item">
            <div className="icon-box">✈</div>
            <div>
              <h4>SmartSchedule</h4>
              <p>Building an enterprise doesn't need your thousands.</p>
            </div>
          </div>
         
        </div>
      </section>

      
      <section className="planning-section">
        <div className="planning-left">
          <h2>Plan a month's worth <br />of social media posts <br />in minutes</h2>
          <p>
            Building an enterprise level site doesn't need nightmare or cost your
            thousands. Felix is purpose built for ease of use and complexity.
          </p>
          <div className="feature-box">
            <div className="icon-box">📄</div>
            <div>
              <h4>Smart Schedule</h4>
              <span>Building an enterprise doesn't need your thousands.</span>
            </div>
          </div>
          <div className="feature-box">
            <div className="icon-box">💬</div>
            <div>
              <h4>Hashtag Finder</h4>
              <span>Building an enterprise doesn't need your thousands.</span>
            </div>
          </div>
          
        </div>
        <div className="planning-right">
          <img src={planningImg} alt="Planning Dashboard" className="planning-main-img" />
        </div>
      </section>


      <section className="report-section">
        <div className="report-left">
          <img src={reportImg} alt="Content Plan Report" className="report-main-img" />
        </div>
        <div className="report-right">
          <h2>Content Plan Do More <br />of What's Working</h2>
          <p>
            Building an enterprise level site doesn't need nightmare or cost your
            thousands. Felix is purpose built for ease of use and complexity.
          </p>
          <div className="report-feature-item">
            <div className="report-icon-box"><img src={icon7} alt="Profile" className="small-feature-icon" /></div>
            <div><h4>Profile Performance</h4><span>Building an enterprise doesn't need your thousands.</span></div>
          </div>
          <div className="report-feature-item">
            <div className="report-icon-box"><img src={icon8} alt="Inspector" className="small-feature-icon" /></div>
            <div><h4>Post Inspector</h4><span>Building an enterprise doesn't need your thousands.</span></div>
          </div>
          <div className="report-feature-item">
            <div className="report-icon-box"><img src={icon9} alt="Summary" className="small-feature-icon" /></div>
            <div><h4>Summary Reports</h4><span>Building an enterprise doesn't need your thousands.</span></div>
          </div>
          
        </div>
      </section>

     
      <section className="feat-stats-section">
        <h2>Businesses all over the world trust <br />Buffer to build their brand</h2>
        <div className="feat-stats-grid">
          <AnimatedStat end={10} suffix=" yrs" label="In Business" duration={1800} />
          <AnimatedStat end={75000} suffix="+" label="Customers" duration={2200} />
          <AnimatedStat end={100000} suffix="+" label="Monthly Blog Readers" duration={2000} />
          <AnimatedStat end={1200000} suffix="+" label="Social Followers" duration={2400} />
        </div>
      </section>


      <section className="testimonial-section">
        <div className="testimonial-card">

          <button className="arrow-btn left-arrow" onClick={() => goTo("left")}>&#8249;</button>

          <div className={`testimonial-content ${animDir === "left" ? "slide-out-right" : animDir === "right" ? "slide-out-left" : ""}`}>
            <h2>Our Happy Family</h2>

            <div className="profile-wrap">
              <img src={t.photo} alt={t.name} className="profile-img" />
              <div className="quote-icon">❝</div>
            </div>

            <h4>
              {t.name} <span>{t.role}</span>
            </h4>

            <div className="stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} style={{ color: i < t.rating ? "#F59E0B" : "#D1D5DB" }}>★</span>
              ))}
            </div>

            <p>{t.text}</p>

         
            <div className="carousel-dots">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  className={`dot-btn ${i === current ? "active" : ""}`}
                  onClick={() => { setAnimDir("right"); setTimeout(() => { setCurrent(i); setAnimDir(""); }, 220); }}
                />
              ))}
            </div>
          </div>

          <button className="arrow-btn right-arrow" onClick={() => goTo("right")}>&#8250;</button>
        </div>
      </section>

    </div>
  );
}