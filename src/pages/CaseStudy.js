import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/CaseStudy.css";


import bannerImg from "../assets/banner6.jpg";


import img1 from "../assets/1.jpg";
import img2 from "../assets/2.jpg";
import img3 from "../assets/3.jpg";
import img4 from "../assets/4.jpg";
import img5 from "../assets/5.jpg";
import img6 from "../assets/6.jpg";

const CaseStudy = () => {
  const navigate = useNavigate();

  const images = [
    {
      id: 1,
      src: img1,
      title: "Analytic Solutions",
      desc: "Posting the right content at the right frequency",
    },
    {
      id: 2,
      src: img2,
      title: "2022 Social Media Benchmark Report",
      desc: "Listen to what they say about you",
    },
    {
      id: 3,
      src: img3,
      title: "Boosts Reach, Recruiting, and Revenue",
      desc: "Automate multiple scenarios",
    },
    {
      id: 4,
      src: img4,
      title: "Innovative Interfaces",
      desc: "Randomised words which don’t repeat",
    },
    {
      id: 5,
      src: img5,
      title: "Analytic Solutions",
      desc: "Internet tends to repeat predefined chunks",
    },
    {
      id: 6,
      src: img6,
      title: "Platform Integration",
      desc: "Our Working Process",
    },
  ];

  return (
    <>
     
      <section
        className="case-hero"
        style={{ backgroundImage: `url(${bannerImg})` }}
      >
        <div className="overlay"></div>
      </section>

      
      <section className="case-container">
        <div className="case-grid">
          {images.map((item) => (
            <div
              key={item.id}
              className="case-img-card"
              onClick={() =>
                navigate(`/case/${item.id}`, { state: item })
              }
            >
              <img src={item.src} alt={item.title} />

              <h3 className="case-title">{item.title}</h3>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default CaseStudy;