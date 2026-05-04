import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../styles/CaseDetail.css";
import caseImg from "../assets/case.jpg";

const CaseDetail = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const data = location.state; 

  if (!data) {
    return (
      <div style={{ padding: "50px", textAlign: "center" }}>
        <h2>No Data Found</h2>
        <button onClick={() => navigate("/case-study")}>
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="case-detail-container">


      <img src={data.src} alt={data.title} />

   
      <h2>{data.title}</h2>

 
      <p>
        Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum been the industry's standard dummy text ever since the 1500s, when an unknown printegalley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting.

remaining essentially unchanged. <br/>It was popularised in the 1960s with the release of Letrsheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
      </p>


      <div className="tick-container">
        <div className="tick-box">
          <p> Listen to what they say about you</p>
          <p>Randomised words which.</p>
        
 <p>Internet tend to repeat predefined chunks</p>
<p>utomate multiple scenarios </p>
        </div>

        <div className="tick-box">
          <p> Internet tend to repeat predefined chunks</p>
          <p>Automate multiple scenarios</p>
           <p>Internet tend to repeat predefined chunks</p>
           <p>Automate multiple scenarios </p>
        </div>
      </div>


      <p>
        Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
      </p>


      <div className="image-row">
        <img src={caseImg} alt="case" />
      </div>
         <h3 className="image-title">Our Working Process</h3>

  
      <p>
       Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum been the industry's standard dummy text ever since the 1500s, when an unknown printegalley of type and scrambled it to make a type specimen book. <br/><br/>It has survived not only five centuries, but also the leap into electronic typesetting.

remaining essentially unchanged. It was popularised in the 1960s with the release of Letrsheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
      </p>

      
    </div>
  );
};

export default CaseDetail;