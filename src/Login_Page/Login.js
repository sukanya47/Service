import React from 'react'
import { FaEnvelope, FaTelegramPlane } from 'react-icons/fa'; // icons

export default function Login() {
    return (
        <div className="signup-container">
            <form className="signup-form">
                <h2 className="signup-title">Sign-In</h2>
                <div className="form-group">
                    <label>Email Address</label>
                    <div className="input-wrapper">
                        <FaEnvelope className="input-icon" />
                        <input type="email" className="form-input" placeholder="Enter Your Email" required />
                    </div>
                </div>
                <div>
                    <div className="input-btnwrapper">
                        <button className='signup-btn'>Sign In</button>
                        <FaTelegramPlane className="btninput-icon" />
                    </div>
                </div>
            </form>
        </div>
    )
}
