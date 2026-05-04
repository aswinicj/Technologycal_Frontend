import React, { useState } from "react";
import "../styles/Contact.css";
import bgImg from "../assets/Imagec (10).jpg";
import img1 from "../assets/USA.jpg";
import img2 from "../assets/USA (1).jpg";
import img3 from "../assets/USA (2).jpg";

const faqData = [
  { question: "Where is my order? Quisque molestie", answer: "Your order is being processed and will be delivered soon." },
  { question: "How can I return an item purchased online?", answer: `✔ Listen to what they say about you\n✔ Randomised words\n✔ Internet repeat chunks\n✔ Automate multiple scenarios` },
  { question: "Can I cancel or change my order?", answer: "Yes, you can cancel before shipping." },
  { question: "I have a promotional or discount code?", answer: "Apply it at checkout page." },
  { question: "Can I integrate my store with Facebook?", answer: "Yes, integration is available." },
];

function Contact() {
  const [activeIndex, setActiveIndex] = useState(1);
  const [formData, setFormData] = useState({
    full_name: "", email: "", company: "", subject: "", message: "",
  });
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const toggle = (index) => setActiveIndex(activeIndex === index ? null : index);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("http://127.0.0.1:8000/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setStatus("✅ Message sent successfully!");
        setFormData({ full_name: "", email: "", company: "", subject: "", message: "" });
      } else {
        setStatus("❌ Something went wrong.");
      }
    } catch (err) {
      setStatus("❌ Server error.");
    }
    setLoading(false);
  };

  return (
    <>
      <section className="contact-hero" style={{ backgroundImage: `url(${bgImg})` }}>
        <div className="contact-overlay"></div>
        <div className="contact-top">
          <h2>Get in Touch</h2>
          <p>📧 contact@technologycal | 📞 (011) 6543 8974 210</p>
        </div>
        <br/><br/><br/><br/><br/>

        <div className="contact-card">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <input name="full_name" placeholder="Full Name *" value={formData.full_name} onChange={handleChange} required />
              <input name="email" type="email" placeholder="Your Email *" value={formData.email} onChange={handleChange} required />
            </div>
            <div className="form-row">
              <input name="company" placeholder="Company *" value={formData.company} onChange={handleChange} />
              <input name="subject" placeholder="Subject *" value={formData.subject} onChange={handleChange} required />
            </div>
            <textarea name="message" placeholder="Message *" value={formData.message} onChange={handleChange} required />

            <button type="submit" disabled={loading}>
              {loading ? "Sending..." : "Send Message"}
            </button>

            {status && (
              <p style={{ color: status.startsWith("✅") ? "green" : "red", fontWeight: "bold", marginTop: "10px" }}>
                {status}
              </p>
            )}
          </form>
        </div>
      </section>

  
      <section className="global-section"><br/><br/><br/><br/><br/>
        <h2 className="global-title">We're Global and Growing</h2>
        <p className="global-sub">Building an enterprise level site doesn't need nightmare or cost your thousands.</p>
        <div className="global-grid">
          <div className="global-card main">
            <span className="badge">Main Office</span>
            <div className="circle pink"><img src={img1} alt="USA" /></div>
            <h3>United States</h3>
            <p>55/123 Norman Street,<br />Sydney NSW 20</p>
          </div>
          <div className="global-card">
            <div className="circle blue"><img src={img2} alt="AUS" /></div>
            <h3>Australia</h3>
            <p>55/123 Norman Street,<br />Sydney NSW 20</p>
          </div>
          <div className="global-card">
            <div className="circle green"><img src={img3} alt="UK" /></div>
            <h3>United Kingdom</h3>
            <p>55/123 Norman Street,<br />Sydney NSW 20</p>
          </div>
        </div>
      </section>

     
      <section className="faq-section">
        <h2 className="faq-title">Frequently Asked Questions</h2>
        <div className="faq-container">
          {faqData.map((item, index) => (
            <div key={index} className={`faq-item ${activeIndex === index ? "active" : ""}`}>
              <div className="faq-question" onClick={() => toggle(index)}>
                <span>{index + 1}. {item.question}</span>
                <div className="circle-btn"></div>
              </div>
              {activeIndex === index && (
                <div className="faq-answer">
                  <p style={{ whiteSpace: "pre-line" }}>{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Contact;