import React, { useState } from 'react'
import Signupform from './Signup_Page/Signupform'
import Login from './Login_Page/Login'

export default function Home() {
    const [showLogin, setShowLogin] = useState(false);
    
        const toggleForm = () => {
            setShowLogin(prev => !prev);
        };
  return (
    <div className='main-container' style={{height:"100vh"}}>
                <div className="welcome-container">
                    <div style={{ display: "flex", justifyContent: "center", height: "100%", alignItems: "center" }}>
                        <div>
                            <div className="icon-box">🚀</div>
                            <h2 className="welcome-title">Welcome to Service Provider</h2>
                            <p className="welcome-subtitle">
                                Join thousands of users who trust us with their workflow management
                            </p>
                            <div className="features">
                                <div className="feature">🔒 Secure</div>
                                <div className="feature">⚡ Fast</div>
                                <div className="feature">✅ Trusted</div>
                            </div>
                        </div>
                    </div>
                </div>
    
                <div className='log-container'> 
                    {showLogin ? <Login /> : <Signupform />}
                    <div className="signup-footer">
                        {/* Sign in link */}
                        <p className="footer-text">
                            {showLogin ? "Don't have an account?" : "Already have an account?"}{" "}
                            <button  onClick={toggleForm} className="footer-link">{showLogin ? "Sign Up":"Sign In"}</button>
                           
                        </p>
    
                        {/* Terms & Privacy */}
                        <p className="footer-small">
                            By creating an account, you agree to our{" "}
                            <span className="footer-link">Terms of Service</span> and{" "}
                            <span className="footer-link">Privacy Policy</span>
                        </p>
                    </div>
                </div>
    
            </div>
  )
}
