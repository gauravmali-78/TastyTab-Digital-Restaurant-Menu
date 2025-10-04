import React, { useState, useEffect } from "react";
import "./FeedbackForm.css";

const FeedbackForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    feedback: "",
  });

  const [submissions, setSubmissions] = useState([]);

  useEffect(() => {
    const savedSubmissions = JSON.parse(localStorage.getItem("feedbacks")) || [];
    setSubmissions(savedSubmissions);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.feedback) {
      const newSubmission = {
        ...formData,
        id: new Date().getTime(),
      };
      const updatedSubmissions = [...submissions, newSubmission];
      localStorage.setItem("feedbacks", JSON.stringify(updatedSubmissions));
      setSubmissions(updatedSubmissions);
      setFormData({ name: "", feedback: "" });
    } else {
      alert("Please fill in both fields.");
    }
  };

  return (
    <div className="feedback-form-container">
      <div className="feedback-form-wrapper">
        <h2 className="form-heading">We Value Your Feedback</h2>
        <form className="feedback-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Your Name:</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="feedback">Your Feedback:</label>
            <textarea
              id="feedback"
              name="feedback"
              value={formData.feedback}
              onChange={handleChange}
              placeholder="Write your feedback"
              required
            />
          </div>
          <button type="submit" className="submit-btn">
            Submit Feedback
          </button>
        </form>

        <h3 className="submissions-heading">Previous Feedback:</h3>
        <div className="feedbacks-list">
          {submissions.length === 0 ? (
            <p>No feedback submitted yet.</p>
          ) : (
            submissions.map((submission) => (
              <div key={submission.id} className="feedback-item">
                <h4>{submission.name}</h4>
                <p>{submission.feedback}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default FeedbackForm;
