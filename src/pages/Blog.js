import React, { useState } from "react";
import bannerImg from "../assets/Banner.jpg";
import "../styles/Blog.css";

import img1 from "../assets/Image (3).jpg";
import img2 from "../assets/Image (4).jpg";
import img3 from "../assets/Image (5).jpg";
import img4 from "../assets/Imageb (5).jpg";
import img5 from "../assets/Imageb (6).jpg";
import img6 from "../assets/Imageb (7).jpg";

import cardImg1 from "../assets/Imageb (8).jpg";
import cardImg2 from "../assets/Imageb (9).jpg";

const blogs = [
  { img: img1, title: "Detailed insights for your social media" },
  { img: img2, title: "New Device Invention for Digital Platform" },
  { img: img3, title: "Business Strategy Make His Goal Achieve" },
  { img: img4, title: "Social Media Holidays Calendar for 2022" },
  { img: img5, title: "Create content faster with artificial intelligence" },
  { img: img6, title: "How to Drive Sales with Automated Instagram" },
];

function BlogHero() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  
  const handleSubscribe = async () => {
    if (!email) return;
    setLoading(true);
    setStatus("");
    try {
      const res = await fetch("http://127.0.0.1:8000/api/newsletter/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setStatus("✅ Trial started! Check your email.");
        setEmail("");
      } else {
        const err = await res.json();
        if (err.email) {
          setStatus("⚠️ This email is already subscribed.");
        } else {
          setStatus("❌ Something went wrong.");
        }
      }
    } catch {
      setStatus("❌ Server error.");
    }
    setLoading(false);
  };

  return (
    <>
  
      <section
        className="blog-hero"
        style={{ backgroundImage: `url(${bannerImg})` }}
      >
        <div className="blog-overlay"></div>
      </section>

  
      <section className="blog-section">
        <div className="blog-grid">
          {blogs.map((blog, index) => (
            <div className="blog-card" key={index}>
              <div className="blog-img">
                <img src={blog.img} alt="blog" />
                <div className="blog-tags"></div>
              </div>
              <div className="blog-content">
                <div className="blog-meta">
                  <span>December 05, 2021</span>
                  <span>3 Min Read</span>
                </div>
                <h3>{blog.title}</h3>
                <p>
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry.
                </p>
                <a href="#">View More</a>
              </div>
            </div>
          ))}
        </div>
      </section>

   
      <section className="cta-section">
        <div className="cta-container">

  
          <div className="cta-left">
            <h2>Start your 7-day free trial</h2>
            <p>Felix can help bring your dream website to life with ease.</p>

            <div className="cta-form">
              <input
                type="email"
                placeholder="Enter your Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button onClick={handleSubscribe} disabled={loading}>
                {loading ? "..." : "Start"}
              </button>
            </div>

       
            {status && (
              <p style={{
                marginTop: "10px",
                color: status.startsWith("✅") ? "green"
                     : status.startsWith("⚠️") ? "orange"
                     : "red",
                fontWeight: "600",
                fontSize: "14px",
              }}>
                {status}
              </p>
            )}

            <div className="cta-features">
              <span>○ Free 7-day trial</span>
              <span>○ No credit card required</span>
              <span>○ Cancel anytime</span>
            </div>
          </div>

  
          <div className="cta-right">
            <img src={cardImg1} alt="Card1" className="cta-img img1" />
            <img src={cardImg2} alt="Card2" className="cta-img img2" />
          </div>

        </div>
      </section>
    </>
  );
}

export default BlogHero;