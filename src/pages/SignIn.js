import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./SignIn.css";

const SignIn = ({ setUser }) => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("");
    setLoading(true);

    if (!isLogin && formData.password !== formData.confirmPassword) {
      setStatus("❌ Passwords do not match.");
      setLoading(false);
      return;
    }

    const endpoint = isLogin
      ? "http://127.0.0.1:8000/api/login/"
      : "http://127.0.0.1:8000/api/register/";

    const body = isLogin
      ? { email: formData.email, password: formData.password }
      : { name: formData.name, email: formData.email, password: formData.password };

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json();

      if (res.ok && data.token) {
        // ✅ token + user சரியா save ஆகும்
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        setUser(data.user);
        setStatus("✅ " + (isLogin ? "Login successful!" : "Registered successfully!"));
        setTimeout(() => navigate("/"), 1000);
      } else {
        setStatus("❌ " + (data.error || "Something went wrong."));
      }
    } catch {
      setStatus("❌ Server error. Django running-ஆ check பண்ணுங்க.");
    }

    setLoading(false);
  };

  return (
    <div className="signin-page">
      <div className="signin-card">

        <div className="signin-logo">
          <span className="dot dot-blue"></span>
          <span className="dot dot-purple"></span>
          <span className="logo-text">Technologycal</span>
        </div>

        <h2>{isLogin ? "Sign In" : "Create Account"}</h2>
        <p className="signin-sub">
          {isLogin
            ? "Welcome back! Please sign in to continue."
            : "Join us today — it's free!"}
        </p>

        <form onSubmit={handleSubmit} className="signin-form">

          {!isLogin && (
            <div className="form-group">
              <label>Full Name *</label>
              <input
                name="name"
                type="text"
                placeholder="Your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
          )}

          <div className="form-group">
            <label>Email *</label>
            <input
              name="email"
              type="email"
              placeholder="your@email.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Password *</label>
            <input
              name="password"
              type="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          {!isLogin && (
            <div className="form-group">
              <label>Confirm Password *</label>
              <input
                name="confirmPassword"
                type="password"
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>
          )}

          <button type="submit" className="signin-btn" disabled={loading}>
            {loading ? "Please wait..." : isLogin ? "Sign In" : "Register"}
          </button>

          {status && (
            <p className={`signin-status ${status.startsWith("✅") ? "success" : "error"}`}>
              {status}
            </p>
          )}
        </form>

        <p className="signin-toggle">
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <button onClick={() => {
            setIsLogin(!isLogin);
            setStatus("");
            setFormData({ name: "", email: "", password: "", confirmPassword: "" });
          }}>
            {isLogin ? " Register" : " Sign In"}
          </button>
        </p>

      </div>
    </div>
  );
};

export default SignIn;