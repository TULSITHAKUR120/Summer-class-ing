import React from "react";
import "./ProfilePage.css";

const ProfilePage = () => {
  return (
    <div className="profile-container">
      {/* Header Section */}
      <div className="profile-header">
        <img
          src="https://via.placeholder.com/150"
          alt="Profile"
          className="profile-picture"
        />
      </div>

      {/* Profile Info */}
      <div className="profile-info">
        <h2>John Doe</h2>
        <p className="headline">
          Web Developer | MERN Stack | Open Source Contributor
        </p>
        <p>Kathmandu, Nepal · <a href="#">Contact Info</a></p>
        <div className="buttons">
          <button className="btn btn-primary">Connect</button>
          <button className="btn btn-outline">Message</button>
        </div>
      </div>

      {/* About Section */}
      <div className="section-card">
        <h3>About</h3>
        <p>
          Passionate web developer with 3+ years of experience in MERN stack
          development. Skilled in building scalable web applications and
          contributing to open-source projects.
        </p>
      </div>

      {/* Experience Section */}
      <div className="section-card">
        <h3>Experience</h3>
        <div className="experience">
          <img src="https://via.placeholder.com/50" alt="Company" />
          <div>
            <h4>Frontend Developer</h4>
            <p><strong>ABC Tech Pvt. Ltd.</strong></p>
            <p><small>Jan 2022 - Present · 2 yrs</small></p>
            <p>
              Working on React and CSS-based UI for enterprise web solutions.
            </p>
          </div>
        </div>
        <div className="experience">
          <img src="https://via.placeholder.com/50" alt="Company" />
          <div>
            <h4>Intern Web Developer</h4>
            <p><strong>XYZ Solutions</strong></p>
            <p><small>Jun 2021 - Dec 2021 · 6 mos</small></p>
            <p>Assisted in backend development using Node.js and MongoDB.</p>
          </div>
        </div>
      </div>

      {/* Skills Section */}
      <div className="section-card">
        <h3>Skills</h3>
        <div className="skills">
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>React</span>
          <span>Node.js</span>
          <span>MongoDB</span>
        </div>
      </div>

      {/* Education Section */}
      <div className="section-card">
        <h3>Education</h3>
        <p>
          <strong>Islington College</strong> · BSc Computing (2019 - 2023)
        </p>
      </div>
    </div>
  );
};

export default ProfilePage;
