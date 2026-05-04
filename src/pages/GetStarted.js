import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/GetStarted.css";
import bannerImg from "../assets/banner4.jpg";
import cardImg1 from "../assets/Imageb (8).jpg";
import cardImg2 from "../assets/Imageb (9).jpg";

const GetStarted = () => {
  const planName  = "Standard";
  const basePrice = { Monthly: "$7.99", Yearly: "$76.70" };
  const user      = JSON.parse(localStorage.getItem("user") || "null");
  const navigate  = useNavigate();

  const [duration,      setDuration]      = useState("Monthly");
  const [email,         setEmail]         = useState("");
  const [orderStatus,   setOrderStatus]   = useState("");
  const [trialStatus,   setTrialStatus]   = useState("");
  const [orderLoading,  setOrderLoading]  = useState(false);
  const [trialLoading,  setTrialLoading]  = useState(false);

  const handleAddToCart = async () => {
    if (!user) { navigate("/signin"); return; }

    setOrderLoading(true); setOrderStatus("");
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://127.0.0.1:8000/api/order/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({
          plan_name:  planName,
          price:      basePrice[duration],
          duration,
          user_name:  user.name,
          user_email: user.email,
        }),
      });
      res.ok ? setOrderStatus("✅ Plan added successfully!") : setOrderStatus("❌ Something went wrong.");
    } catch { setOrderStatus("❌ Server error."); }
    setOrderLoading(false);
    setTimeout(() => setOrderStatus(""), 4000);
  };

  const handleTrialSubmit = async () => {
    if (!email) { setTrialStatus("❌ Please enter your email."); return; }
    setTrialLoading(true); setTrialStatus("");
    try {
      const res = await fetch("http://127.0.0.1:8000/api/newsletter/", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) { setTrialStatus("✅ Trial started!"); setEmail(""); }
      else setTrialStatus("❌ Already subscribed or error.");
    } catch { setTrialStatus("❌ Server error."); }
    setTrialLoading(false);
    setTimeout(() => setTrialStatus(""), 4000);
  };

  return (
    <div className="getstarted-page">
      <div className="about-hero" style={{ backgroundImage: `url(${bannerImg})` }}>
        <div className="overlay"></div>
      </div>
      <div className="plan-container">
        <div className="plan-card">
          <h3>Choose Your Plan Duration</h3>
          {user && <p style={{ color:"#4f46e5", fontWeight:"600", fontSize:"14px", marginBottom:"8px" }}>👤 Welcome, {user.name}!</p>}
          {!user && <p style={{ color:"#f59e0b", fontWeight:"600", fontSize:"13px", marginBottom:"8px" }}>⚠️ Please sign in to purchase a plan.</p>}
          <p>Building an enterprise level site doesn't need nightmare or cost your thousands.</p>
          <h2>{basePrice[duration]} <span>/ {duration === "Yearly" ? "year" : "month"}</span></h2>
          <label>Select Plan Duration</label>
          <select value={duration} onChange={(e) => setDuration(e.target.value)}>
            <option value="Monthly">Monthly</option>
            <option value="Yearly">Yearly</option>
          </select>
          <button className="cart-btn" onClick={handleAddToCart} disabled={orderLoading}>
            {orderLoading ? "Processing..." : "Add to Cart"}
          </button>
          {orderStatus && <p style={{ marginTop:"12px", color: orderStatus.startsWith("✅")?"green":"red", fontWeight:"600", fontSize:"14px" }}>{orderStatus}</p>}
        </div>
        <div className="feature-card">
          <h3>Automated Google Search <br />Ads Autopilot</h3>
          <p>Building an enterprise level site doesn't need nightmare or cost your thousands.</p>
          <ul>
            <li>All in Basic, plus</li><li>Up to 10 credit cards</li>
            <li>Invest in stocks, ETFs and cryptos</li><li>Premium customer support</li>
          </ul>
        </div>
      </div>
      <section className="cta-section">
        <div className="cta-container">
          <div className="cta-left">
            <h2>Start your 7-day free trial</h2>
            <p>Felix can help bring your dream website to life with ease.</p>
            <div className="cta-form">
              <input type="email" placeholder="Enter your Email" value={email} onChange={(e) => setEmail(e.target.value)} />
              <button onClick={handleTrialSubmit} disabled={trialLoading}>{trialLoading ? "..." : "Start"}</button>
            </div>
            {trialStatus && <p style={{ marginTop:"10px", color: trialStatus.startsWith("✅")?"green":"red", fontWeight:"600", fontSize:"14px" }}>{trialStatus}</p>}
            <div className="cta-features">
              <span>○ Free 7-day trial</span><span>○ No credit card required</span><span>○ Cancel anytime</span>
            </div>
          </div>
          <div className="cta-right">
            <img src={cardImg1} alt="Card1" className="cta-img img1" />
            <img src={cardImg2} alt="Card2" className="cta-img img2" />
          </div>
        </div>
      </section>
    </div>
  );
};
export default GetStarted;