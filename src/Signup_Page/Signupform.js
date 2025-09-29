import React from 'react';
import './Signupform.css';
import { FaUser, FaEnvelope, FaPhone, FaTelegramPlane } from 'react-icons/fa'; // icons

export default function Signupform() {
  return (
      <div className="signup-container">
        <form className="signup-form">
          <h2 className="signup-title">Create Account</h2>

          {/* Full Name */}
          <div className="form-group">
            <label>Full Name</label>
            <div className="input-wrapper">
              <FaUser className="input-icon" />
              <input type="text" className="form-input" placeholder="Enter Your Name" required />
            </div>
          </div>

          {/* Email */}
          <div className="form-group">
            <label>Email Address</label>
            <div className="input-wrapper">
              <FaEnvelope className="input-icon" />
              <input type="email" className="form-input" placeholder="Enter Your Email" required />
            </div>
          </div>

          {/* Phone */}
          <div className="form-group">
            <label>Phone Number</label>
            <div className="input-wrapper">
              <FaPhone className="input-icon" />
              <input type="tel" className="form-input" placeholder="Enter Your Phone Number" required />
            </div>
          </div>

          <div>
            <div className="input-btnwrapper">
              <button className='signup-btn'>Sign Up</button>
              <FaTelegramPlane className="btninput-icon" />
            </div>
          </div>
        </form>
      </div>
  );
}
