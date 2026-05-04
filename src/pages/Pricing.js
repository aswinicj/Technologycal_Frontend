import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Pricing.css";

import bannerImg from "../assets/banner1.jpg";
import guaranteeIcon from "../assets/Iconp (4).jpg";

export default function Pricing() {
  const navigate = useNavigate();


  const [activeIndex, setActiveIndex] = useState(1); 

  const plans = [
    {
      title: "STANDARD",
      price: "$7.99",
      save: "Save 20%",
    },
    {
      title: "SUPER",
      price: "$14.99",
      save: "Popular",
    },
    {
      title: "SUPREME",
      price: "$19.99",
      save: "Save 30%",
    },
  ];

  return (
    <>
    
      <section
        className="pricing-banner"
        style={{
          backgroundImage: `url(${bannerImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="pricing-overlay"></div>
      </section>

     
      <section className="pricing-section">
        <div className="pricing-grid">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`pricing-card ${
                activeIndex === index ? "active" : ""
              }`}
              onClick={() => setActiveIndex(index)}
            >
              <div className="pricing-header">
                <h4>{plan.title}</h4>

                <span
                  className={`save-tag ${
                    plan.save === "Popular" ? "popular" : ""
                  }`}
                >
                  {plan.save}
                </span>
              </div>

              <div className="price-box">
                <h2>
                  {plan.price}
                  <span>/ m</span>
                </h2>
                <p>$190 billed annually</p>
              </div>

              <ul className="features-list">
                <li>3 Social Set</li>
                <li>150 posts per social</li>
                <li>Phone Support</li>
                <li>Planning & publishing</li>
                <li>Advanced Analytics</li>
                <li className="disabled">1,000 Posts/mo across</li>
                <li className="disabled">
                  Instagram, Pinterest & Facebook
                </li>
                <li className="disabled">Unlimited Post Designs</li>
              </ul>

             
              <button
                className={`pricing-btn ${
                  activeIndex === index ? "active-btn" : ""
                }`}
                onClick={(e) => {
                  e.stopPropagation(); 
                  setActiveIndex(index);

                  if (plan.price === "$7.99") {
                    navigate("/get-started/super");
                  } else if (plan.price === "$14.99") {
                    navigate("/get-started");
                  } else if (plan.price === "$19.99") {
                    navigate("/get-started/supreme");
                  }
                }}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>
      </section>

     
      <section className="guarantee-section">
        <div className="guarantee-card">
          <div className="guarantee-left">
            <img
              src={guaranteeIcon}
              alt="Guarantee"
              className="guarantee-icon"
            />
            <h3>
              100%
              <br />
              No-Risk
            </h3>
          </div>

          <div className="guarantee-right">
            <h2>Our 100% No-Risk Money Back Guarantee</h2>

            <p>
              Over the next 5 days, make an informed decision. If you're not satisfied,
              we’ll instantly refund 100% of your money.
            </p>

            <h4>Co-Founder, CEO</h4>
          </div>
        </div>
      </section>


      <section className="pricing-section">
        <h2 className="pricing-title">Compare pricing packages</h2>

        <div className="pricing-table">
          <div className="table-row table-header">
            <div>Features</div>
            <div>Standard <span>$7.99 / month</span></div>
            <div>Super <span>$14.99 / month</span></div>
            <div>Supreme <span>$19.99 / month</span></div>
          </div>
    <div className="table-category">Social Platforms</div>

    <div className="table-row">
      <div>Facebook</div><div>✔</div><div>✔</div><div>✔</div>
    </div>

    <div className="table-row">
      <div>Twitter</div><div></div><div>✔</div><div>✔</div>
    </div>

    <div className="table-row">
      <div>Instagram</div><div></div><div>✔</div><div>✔</div>
    </div>

    <div className="table-row">
      <div>Google My Business</div><div></div><div>✔</div><div>✔</div>
    </div>


    <div className="table-category">Publish</div>

    <div className="table-row">
      <div>Monthly Posts</div><div>✔</div><div></div><div>✔</div>
    </div>

    <div className="table-row">
      <div>Publish Images</div><div></div><div></div><div>✔</div>
    </div>

    <div className="table-row">
      <div>Post Recycling</div><div></div><div>✔</div><div>✔</div>
    </div>

    <div className="table-row">
      <div>Custom Queues</div><div></div><div>✔</div><div>✔</div>
    </div>

    <div className="table-row">
      <div>Hashtag Suggestions</div><div>✔</div><div>✔</div><div>✔</div>
    </div>

    <div className="table-row">
      <div>Story Approvals</div><div></div><div>✔</div><div>✔</div>
    </div>


    <div className="table-category">Analyze</div>

    <div className="table-row">
      <div>Post Insights</div><div></div><div>✔</div><div>✔</div>
    </div>

    <div className="table-row">
      <div>Followers Growth Trends</div><div></div><div>✔</div><div>✔</div>
    </div>

    <div className="table-row">
      <div>Top Performing Posts</div><div></div><div>✔</div><div>✔</div>
    </div>

    <div className="table-row">
      <div>Content Approvals</div><div></div><div>✔</div><div>✔</div>
    </div>

    <div className="table-row">
      <div>Leave Notes</div><div></div><div>✔</div><div>✔</div>
    </div>

    <div className="table-row">
      <div>Live Chat</div><div></div><div>✔</div><div>✔</div>
    </div>
    </div>
      </section>
    </>
  );
}