import React, { useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import "../styles/Apply.css";
import img7 from "../assets/01.jpg";

const Apply = () => {
  const { jobId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const job = location.state;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    job_title: job?.title || "",
    message: "",
  });
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");
    try {
      const res = await fetch("http://127.0.0.1:8000/api/apply/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", phone: "", job_title: job?.title || "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
    setLoading(false);
  };

  if (!job) {
    return (
      <>
        <section
          className="apply-hero"
          style={{ backgroundImage: `url(${img7})` }}
        >
          <div className="overlay" />
          <div className="apply-hero-content">
            <div className="badge">Careers</div>
            <h1>Apply Now</h1>
            <p className="hero-sub">Job not found. Please go back.</p>
          </div>
        </section>

        <div className="not-found-box">
          <h2>Job not found</h2>
          <p>The position you're looking for may no longer be available.</p>
          <button className="back-btn" onClick={() => navigate("/career")}>
            ← Go Back to Careers
          </button>
        </div>
      </>
    );
  }

  return (
    <>
      
      <section
        className="apply-hero"
        style={{ backgroundImage: `url(${img7})` }}
      >
        <div className="overlay" />
        <div className="apply-hero-content">
          <div className="badge">Now Hiring</div>
          <h1>Apply Now</h1>
          <p className="hero-sub">
            You're applying for <b>{job.title}</b>
          </p>
        </div>
      </section>

     
      <div className="job-meta-strip">
        <div className="meta-item">
          <span className="meta-icon">📍</span>
          Location: <span>{job.location}</span>
        </div>
        <div className="meta-item">
          <span className="meta-icon">💼</span>
          Type: <span>{job.type}</span>
        </div>
        <div className="meta-item">
          <span className="meta-icon">🏷️</span>
          Category: <span>{job.category}</span>
        </div>
      </div>

   
      <div className="apply-page-wrapper">
        <div className="apply-page-inner">

          <div className="apply-section-header">
            <h2>Tell Us About Yourself</h2>
            <p>Fill in the details below and we'll get back to you shortly.</p>
          </div>

          <div className="apply-card">

         
            <div className="apply-card-top">
              <div>
                <h3>{job.title}</h3>
                <p>{job.location} · {job.type}</p>
              </div>
              <div className="step-indicator">
                <div className="step-dot active" />
                <div className="step-dot" />
                <div className="step-dot" />
              </div>
            </div>

           
            <div className="apply-form-body">
              <form onSubmit={handleSubmit}>

               
                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input
                      name="name"
                      placeholder="e.g. Arjun Kumar"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Email Address *</label>
                    <input
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                
                <div className="form-row">
                  <div className="form-group">
                    <label>Phone Number</label>
                    <input
                      name="phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label>Applying For</label>
                    <input
                      name="job_title"
                      value={formData.job_title}
                      readOnly
                      className="input-readonly"
                    />
                  </div>
                </div>

              
                <div className="form-group">
                  <label>Why Should We Hire You?</label>
                  <textarea
                    name="message"
                    placeholder="Tell us about your experience, skills, and what makes you the right fit..."
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                  />
                </div>

                <button
                  type="submit"
                  className="apply-submit-btn"
                  disabled={loading}
                >
                  {loading ? "Submitting your application..." : "Submit Application →"}
                </button>

                {status === "success" && (
                  <div className="apply-status success">
                    ✓ Application submitted successfully! We'll be in touch soon.
                  </div>
                )}
                {status === "error" && (
                  <div className="apply-status error">
                    ✗ Something went wrong. Please try again or check your connection.
                  </div>
                )}

              </form>
            </div>
          </div>

        </div>
      </div>
    </>
  );
};

export default Apply;