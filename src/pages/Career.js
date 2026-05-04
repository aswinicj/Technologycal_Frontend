import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Career.css";
import userImg from "../assets/Image (14).jpg";
import img7 from "../assets/01.jpg";

const testimonials = [
  {
    name: "Mick G.",
    role: "Head of Sales and Marketing",
    text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
    img: userImg,
  },
  {
    name: "John D.",
    role: "UI Designer",
    text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
    img: userImg,
  },
];

const Career = () => {
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/jobs/")
      .then((res) => res.json())
      .then((data) => { setJobs(data); setLoading(false); })
      .catch((err) => { console.error("Jobs fetch error:", err); setLoading(false); });
  }, []);

  const prev = () => setIndex(index === 0 ? testimonials.length - 1 : index - 1);
  const next = () => setIndex(index === testimonials.length - 1 ? 0 : index + 1);

  const categories = [...new Set(jobs.map((j) => j.category))];

  return (
    <>
     
      <section className="aboutt" style={{ backgroundImage: `url(${img7})` }}>
        <div className="overlay"></div>
        <div className="about-hero-content">
          <h1 className="about-hero-title">Career</h1>
          <p className="about-hero-subtitle">
            Lorem Ipsum is simply dummy text of the printing<br />
            and typesetting industry.
          </p>
        </div>
      </section>

      {/* JOB SECTION */}
      <div className="career-container">
        <h1 className="career-title">
          Become a part of our big family <br />
          to inspire and get inspired by <br />
          <span>professional experts.</span>
        </h1>

        {loading ? (
          <p style={{ textAlign: "center", padding: "40px", color: "#6b7280" }}>Loading jobs...</p>
        ) : jobs.length === 0 ? (
          <p style={{ textAlign: "center", padding: "40px", color: "#6b7280" }}>No jobs available at the moment.</p>
        ) : (
          categories.map((category) => (
            <div key={category}>
              <h2 className="career-category">{category}</h2>
              {jobs.filter((j) => j.category === category).map((job) => (
                <div className="job-card" key={job.id}>
                  <div className="job-left">
                    <h3>{job.title}</h3>
                    <p className="job-meta">{job.location} | <span>{job.type}</span></p>
                    <p className="job-desc">{job.description}</p>
                  </div>

              
                  <button
                    className="apply-btn"
                    onClick={() => navigate("/apply", { state: job })}
                  >
                    Apply Now
                  </button>
                </div>
              ))}
            </div>
          ))
        )}
      </div>


      <div className="cta-section">
        <h2>Can't find the perfect position?</h2>
        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
        <button className="cta-btn" onClick={() => navigate("/contact")}>Contact</button>
      </div>


      <div className="testimonial-container">
        <h2>Our Happy Family</h2>
        <div className="testimonial-card">
          <button className="nav-btn left" onClick={prev}>‹</button>
          <div className="testimonial-content">
            <img src={testimonials[index].img} alt="user" />
            <h4>{testimonials[index].name}</h4>
            <p className="role">{testimonials[index].role}</p>
            <div className="stars">★★★★★</div>
            <p className="desc">{testimonials[index].text}</p>
          </div>
          <button className="nav-btn right" onClick={next}>›</button>
        </div>
      </div>
    </>
  );
};

export default Career;