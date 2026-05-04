import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from "./components/ScrollToTop";

import Home from './pages/Home';
import Features from './pages/Features';
import Career from './pages/Career';
import Pricing from './pages/Pricing';
import Blog from './pages/Blog';
import About from './pages/About';
import Contact from "./pages/Contact";

import ApplyPage from "./pages/ApplyPage";
import Apply from "./pages/Apply";

import GetStarted from "./pages/GetStarted";
import SuperPage from "./pages/SuperPage";
import SupremePage from "./pages/SupremePage";

import CaseStudy from "./pages/CaseStudy";
import CaseDetail from "./pages/CaseDetail";

import SignIn from "./pages/SignIn";  

import './App.css';

function App() {
 
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  return (
    <Router>
      <ScrollToTop />

    
      <Navbar user={user} setUser={setUser} />

      <main style={{ marginTop: "80px", minHeight: "80vh" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/features" element={<Features />} />
          <Route path="/about" element={<About />} />
          <Route path="/career" element={<Career />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />

          <Route path="/apply" element={<ApplyPage />} />
          <Route path="/apply/:jobId" element={<Apply />} />

          <Route path="/get-started" element={<GetStarted />} />
          <Route path="/get-started/super" element={<SuperPage />} />
          <Route path="/get-started/supreme" element={<SupremePage />} />

          <Route path="/case-study" element={<CaseStudy />} />
          <Route path="/case/:id" element={<CaseDetail />} />

  
          <Route path="/signin" element={<SignIn setUser={setUser} />} />
        </Routes>
      </main>

      <Footer />
    </Router>
  );
}

export default App;