import React, { useState, useEffect } from "react";
import "../styles/AdminDashboard.css";

const TABS = ["Applications", "Contacts", "Newsletter"];

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("Applications");
  const [applications, setApplications] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [newsletters, setNewsletters] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [appRes, conRes, newsRes] = await Promise.all([
        fetch("http://127.0.0.1:8000/api/applications/"),
        fetch("http://127.0.0.1:8000/api/contacts/"),
        fetch("http://127.0.0.1:8000/api/newsletters/"),
      ]);
      setApplications(await appRes.json());
      setContacts(await conRes.json());
      setNewsletters(await newsRes.json());
    } catch (err) {
      console.error("Fetch error:", err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const formatDate = (dateStr) => {
    if (!dateStr) return "-";
    return new Date(dateStr).toLocaleString("en-IN", {
      day: "2-digit", month: "short", year: "numeric",
      hour: "2-digit", minute: "2-digit"
    });
  };

  return (
    <div className="admin-wrapper">


      <div className="admin-header">
        <div className="admin-logo">
          <span className="dot dot-blue"></span>
          <span className="dot dot-purple"></span>
          <h2>Technologycal — Admin Dashboard</h2>
        </div>
        <button className="refresh-btn" onClick={fetchData}>🔄 Refresh</button>
      </div>

   
      <div className="admin-stats">
        <div className="stat-card blue">
          <h3>{applications.length}</h3>
          <p>Job Applications</p>
        </div>
        <div className="stat-card purple">
          <h3>{contacts.length}</h3>
          <p>Contact Messages</p>
        </div>
        <div className="stat-card green">
          <h3>{newsletters.length}</h3>
          <p>Newsletter Subscribers</p>
        </div>
      </div>


      <div className="admin-tabs">
        {TABS.map(tab => (
          <button
            key={tab}
            className={`tab-btn ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>


      <div className="admin-table-wrapper">
        {loading ? (
          <div className="admin-loading">Loading...</div>
        ) : (

  
          activeTab === "Applications" ? (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Job Title</th>
                  <th>Message</th>
                  <th>Applied At</th>
                </tr>
              </thead>
              <tbody>
                {applications.length === 0 ? (
                  <tr><td colSpan="7" className="no-data">No applications yet</td></tr>
                ) : (
                  applications.map((app, i) => (
                    <tr key={app.id}>
                      <td>{i + 1}</td>
                      <td>{app.name}</td>
                      <td>{app.email}</td>
                      <td>{app.phone || "-"}</td>
                      <td><span className="badge-job">{app.job_title}</span></td>
                      <td className="msg-cell">{app.message || "-"}</td>
                      <td>{formatDate(app.applied_at)}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>

          
          ) : activeTab === "Contacts" ? (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Company</th>
                  <th>Subject</th>
                  <th>Message</th>
                  <th>Sent At</th>
                </tr>
              </thead>
              <tbody>
                {contacts.length === 0 ? (
                  <tr><td colSpan="7" className="no-data">No messages yet</td></tr>
                ) : (
                  contacts.map((c, i) => (
                    <tr key={c.id}>
                      <td>{i + 1}</td>
                      <td>{c.full_name}</td>
                      <td>{c.email}</td>
                      <td>{c.company || "-"}</td>
                      <td>{c.subject}</td>
                      <td className="msg-cell">{c.message}</td>
                      <td>{formatDate(c.sent_at)}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>

        
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Email</th>
                  <th>Subscribed At</th>
                </tr>
              </thead>
              <tbody>
                {newsletters.length === 0 ? (
                  <tr><td colSpan="3" className="no-data">No subscribers yet</td></tr>
                ) : (
                  newsletters.map((n, i) => (
                    <tr key={n.id}>
                      <td>{i + 1}</td>
                      <td>{n.email}</td>
                      <td>{formatDate(n.subscribed_at)}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;