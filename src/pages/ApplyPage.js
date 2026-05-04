import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../styles/ApplyPage.css";
import bannerImg from "../assets/banner5.jpg";
import jobImg from "../assets/Imagecare (11).jpg";

const ApplyPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  
  const job = location.state;

  return (
    <div className="apply-page">

      {/* TOP BANNER */}
      <div
        className="about-hero"
        style={{
          backgroundImage: `url(${bannerImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      ></div>

      
      <div className="apply-container">

       
        <div className="apply-left">
          <h2>Job Responsibilities</h2>
          <p>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
            Lorem Ipsum been the industry's standard dummy text ever since the 1500s,
            when an unknown printer took a galley of type.
          </p>
          <ul>
            <li>Listen to what they say about you</li>
            <li>Randomised words which don't look even slightly believable</li>
            <li>Internet tend to repeat predefined chunks</li>
            <li>Automate multiple scenarios</li>
          </ul>
          <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.</p>

          <img src={jobImg} alt="job" className="apply-image" />

          <h2>Job Requirements</h2>
          <p>
            When an unknown printer took a galley of type and scrambled it to make a
            type specimen book. It has survived not only five centuries, but also the
            leap into electronic typesetting, remaining essentially unchanged. It was
            popularised in the 1960s with the release of Letrsheets containing Lorem
            Ipsum passages.
          </p>
        </div>


        <div className="apply-card">

          
          {job ? (
            <>
              <h3>{job.title}</h3>
              <p style={{ color: "#6b7280", fontSize: "14px", marginBottom: "8px" }}>
                📍 {job.location} &nbsp;|&nbsp; ⏱ {job.type}
              </p>
              <p style={{ color: "#6b7280", fontSize: "14px", marginBottom: "16px" }}>
                🏷 {job.category}
              </p>
              <p>{job.description}</p>
            </>
          ) : (
            <>
              <h3>Apply today</h3>
              <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
            </>
          )}

       
          <button
            className="apply-now-btn"
            onClick={() => navigate(`/apply/${job?.id || "general"}`, { state: job })}
            style={{ marginTop: "20px" }}
          >
            Apply Now
          </button>

        </div>

      </div>
    </div>
  );
};

export default ApplyPage;