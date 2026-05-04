import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/About.css";
import img7 from "../assets/01.jpg";
import mainImg from "../assets/aboutimg.jpg";
import missionImg1 from "../assets/Imageab (1).jpg";
import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import icon1 from "../assets/Iconab (1).jpg";
import icon2 from "../assets/Iconab.jpg";
import icon3 from "../assets/Iconab2.png";
import icon4 from "../assets/Iconab (3).jpg";
import icon5 from "../assets/Iocnabb.jpg";
import icon6 from "../assets/Iconab (2).jpg";
import team1 from "../assets/Image (2).jpg";
import team2 from "../assets/Imageab (3).jpg";
import team3 from "../assets/Imageab (4).jpg";
import useCountUp from "../hooks/useCountUp";


const AboutStat = ({ end, suffix, label }) => {
  const { count, ref } = useCountUp(end, 2200);
  const fmt = (n) => {
    if (n >= 1000000) return (n / 1000000).toFixed(1) + "m";
    if (n >= 1000) return (n / 1000).toFixed(0) + "k";
    return n.toString();
  };
  return (
    <div ref={ref}>
      <h3>{fmt(count)}{suffix}</h3>
      <p>{label}</p>
    </div>
  );
};

function About() {
  const navigate = useNavigate();

  return (
    <>

      <section
        className="about-hero"
        style={{ backgroundImage: `url(${img7})`, backgroundSize: "cover", backgroundPosition: "center" }}
      >
        <div className="about-overlay" />
        <div className="about-hero-content">
          <h1 className="about-hero-title">About Us</h1>
          <p className="about-hero-subtitle">
            Lorem Ipsum is simply dummy text of the printing <br />and typesetting industry
          </p>
        </div>
      </section>

   
      <section className="mission-section">
        <div className="mission-container">
          <div className="mission-left">
            <img src={mainImg} alt="Mission" className="mission-main-img" />
          </div>
          <div className="mission-right">
            <h2>We're on a mission to <br />bring ideas to life.</h2>
            <p className="mission-desc">
              Building an enterprise level site doesn't need nightmare or cost your thousands.
              Felix is purpose built for ease of use.
            </p>
            <div className="mission-feature">
              <div className="mission-icon">✈</div>
              <div>
                <h4>How technology started</h4>
                <span>Building an enterprise doesn't need your thousands.</span>
              </div>
            </div>
            <div className="mission-feature">
              <div className="mission-icon">⚙</div>
              <div>
                <h4>Endless Possibilities</h4>
                <span>Building an enterprise doesn't need your thousands.</span>
              </div>
            </div>
            <button className="mission-btn" onClick={() => navigate("/career")}>Join our Team</button>
          </div>
        </div>
      </section>

    
      <section className="stats-section">
        <h2>Businesses all over the world trust <br />Buffer to build their brand</h2>
        <div className="stats-grid">
          <AboutStat end={10}      suffix=" yrs" label="In Business" />
          <AboutStat end={75000}   suffix="+"    label="Customers" />
          <AboutStat end={100000}  suffix="+"    label="Monthly Blog Readers" />
          <AboutStat end={1200000} suffix="+"    label="Social Followers" />
        </div>
      </section>


      <div className="mission-section">
        <div className="mission-text">
          <h2 className="mission-heading">Our Mission</h2>
          <p className="mission-para">
            Building an enterprise level site doesn't need nightmare or cost your thousands.<br />
            Felix is purpose built for ease of use and flexibility.
          </p>
          <ul className="mission-list">
            <li><span className="tick">✔</span> Posting to social media, blogs, and messengers</li>
            <li><span className="tick">✔</span> Working with images and videos</li>
            <li><span className="tick">✔</span> The Future of Writing Blog Articles</li>
          </ul>
        </div>
        <div className="mission-images">
          <img src={missionImg1} alt="mission1" />
        </div>
      </div>


      <div className="values-section">
        <h2>Our Values</h2>
        <div className="values-grid">
          {[
            { img: icon2, title: "Innovation" },
            { img: icon1, title: "Growth" },
            { img: icon3, title: "Ownership" },
            { img: icon6, title: "Team Work" },
            { img: icon5, title: "Commitment" },
            { img: icon4, title: "Positivity" },
          ].map((v) => (
            <div className="card" key={v.title}>
              <img src={v.img} alt={v.title} />
              <h4>{v.title}</h4>
              <p>Building an enterprise doesn't need nightmare or cost your thousands. Felix is purpose built.</p>
            </div>
          ))}
        </div>
      </div>


      <section className="team-section">
        <div className="team-header">
          <div>
            <h2>Our Team</h2>
            <p>Building an enterprise level site doesn't need nightmare or cost your thousands.</p>
          </div>
          <button className="team-btn" onClick={() => navigate("/career")}>Join Our Team</button>
        </div>
        <div className="team-grid">
          {[
            { img: team1, name: "Princy Flora",      role: "Co-Founder of Alifirm" },
            { img: team2, name: "Stefhen Richards",  role: "CEO & Art Director" },
            { img: team3, name: "Katherine",         role: "Head of Finance" },
          ].map((m) => (
            <div className="team-card" key={m.name}>
              <img src={m.img} alt={m.name} />
              <h4>{m.name}</h4>
              <span>{m.role}</span>
             
            </div>
          ))}
        </div>
      </section>

  
      <section className="investors-section">
        <h2 className="investors-title">Our Investors</h2>
        <div className="investors-grid">
          <div className="investor-card">
            <h3 className="fb">facebook</h3>
            <p>One of a select group of Facebook Marketing Partners in Advertising Technology and Management.</p>
          </div>
          <div className="investor-card">
            <h3>INI_TECH</h3>
            <p>One of a select group of Facebook Marketing Partners in Advertising Technology and Management.</p>
          </div>
          <div className="investor-card">
            <h3 className="google">G<span>o</span><span>o</span><span>g</span><span>l</span><span>e</span></h3>
            <p>One of a select group of Facebook Marketing Partners in Advertising Technology and Management.</p>
          </div>
          <div className="investor-card">
            <h3 className="umbrella">Umbrella</h3>
            <p>One of a select group of Facebook Marketing Partners in Advertising Technology and Management.</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;