// App.js
import React, { useState } from "react";
import "./styles.css";
import { Link } from "react-router-dom";

const App = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    college: "",
    course: "",
    mobile: "",
    event: "",
    branchYear: "",
    mcq1: "",
    mcq2: "",
    mcq3: "",
    mcq4: "",
    mcq5: "",
    skillLearned: "",
    favoritePart: "",
    careerUse: "",
    newConcept: "",
    suggestion: "",
  });

  const events = [
    "Select Event / Workshop",
    "Workshop 1",
    "Workshop 2",
    "Workshop 3",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert("Form submitted successfully!");
  };

  return (
    <div className="container">
      

      <h1>Workshop Feedback Form</h1>
      <form onSubmit={handleSubmit}>
        <section className="participant-details">
          <h2>Participant Details</h2>
           <label></label>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email ID"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="college"
            placeholder="College Name"
            value={formData.college}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="course"
            placeholder="Course Name"
            value={formData.course}
            onChange={handleChange}
            required
          />
          <input
            type="tel"
            name="mobile"
            placeholder="Mobile No"
            value={formData.mobile}
            onChange={handleChange}
            required
          />
          <select
            name="event"
            value={formData.event}
            onChange={handleChange}
            required
          >
            {events.map((event, idx) => (
              <option key={idx} value={event}>
                {event}
              </option>
            ))}
          </select>
          <input
            type="text"
            name="branchYear"
            placeholder="Branch / Year"
            value={formData.branchYear}
            onChange={handleChange}
            required
          />
        </section>

        <section className="mcq-section">
          <h2>Section 1 – MCQ Questions</h2>
          <div className="question">
            <label>1. Which of the following best defines “Workshop”?</label>
            <select
              name="mcq1"
              value={formData.mcq1}
              onChange={handleChange}
              required
            >
              <option value="">Select Answer</option>
              <option value="A">A. Group learning session</option>
              <option value="B">B. Festival event</option>
              <option value="C">C. Sports competition</option>
              <option value="D">D. None of these</option>
            </select>
          </div>

          <div className="question">
            <label>2. What is the main purpose of attending a workshop?</label>
            <select
              name="mcq2"
              value={formData.mcq2}
              onChange={handleChange}
              required
            >
              <option value="">Select Answer</option>
              <option value="A">A. Networking</option>
              <option value="B">B. Practical Learning</option>
              <option value="C">C. Certification only</option>
              <option value="D">D. None</option>
            </select>
          </div>

          <div className="question">
            <label>
              3. Which platform is best for professional networking?
            </label>
            <select
              name="mcq3"
              value={formData.mcq3}
              onChange={handleChange}
              required
            >
              <option value="">Select Answer</option>
              <option value="A">A. Instagram</option>
              <option value="B">B. YouTube</option>
              <option value="C">C. LinkedIn</option>
              <option value="D">D. Facebook</option>
            </select>
          </div>

          <div className="question">
            <label>4. What does “BFSI” stand for?</label>
            <select
              name="mcq4"
              value={formData.mcq4}
              onChange={handleChange}
              required
            >
              <option value="">Select Answer</option>
              <option value="A">A. Banking, Finance, and Insurance</option>
              <option value="B">
                B. Banking, Financial Services & Insurance
              </option>
              <option value="C">C. Business, Finance, and Investments</option>
              <option value="D">D. None</option>
            </select>
          </div>

          <div className="question">
            <label>5. upDate Education mainly focuses on:</label>
            <select
              name="mcq5"
              value={formData.mcq5}
              onChange={handleChange}
              required
            >
              <option value="">Select Answer</option>
              <option value="A">A. Gaming</option>
              <option value="B">B. Online Courses & HR</option>
              <option value="C">C. Travel</option>
              <option value="D">D. Entertainment</option>
            </select>
          </div>
        </section>

        <section className="short-answer">
          <h2>Section 2 - Objective / Short Answer</h2>
          <textarea
            name="skillLearned"
            placeholder="1. Write one skill you learned today"
            value={formData.skillLearned}
            onChange={handleChange}
            required
          />
          <textarea
            name="favoritePart"
            placeholder="2. What was your favorite part of this workshop?"
            value={formData.favoritePart}
            onChange={handleChange}
            required
          />
          <textarea
            name="careerUse"
            placeholder="3. How will you use this knowledge in your career?"
            value={formData.careerUse}
            onChange={handleChange}
            required
          />
          <textarea
            name="newConcept"
            placeholder="4. Mention one new concept you learned"
            value={formData.newConcept}
            onChange={handleChange}
            required
          />
          <textarea
            name="suggestion"
            placeholder="5. Any suggestion for improvement?"
            value={formData.suggestion}
            onChange={handleChange}
          />
        </section>

        <button type="submit">
          <Link className="text-white" to="/card">
            Submit
          </Link>
        </button>
      </form>
    </div>
  );
};

export default App;
