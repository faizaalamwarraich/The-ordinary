import React from "react";
import "./Footer.css";
import instagram from "../Assets/instagram.png";
import facebook from "../Assets/facebook.png";
import twitter from "../Assets/twitter.png";

const Footer = () => {
    return (
        <footer className="footer">
            {/* Newsletter Section */}
            <div className="newsletter">
                <h2>Stay Updated!</h2>
                <p>Subscribe to our newsletter for exclusive offers and updates.</p>
                <div className="newsletter-form">
                    <input type="email" placeholder="Enter your email" />
                    <button>Subscribe</button>
                </div>
            </div>

            {/* Footer Links Section */}
            <div className="footer-links">
                <div className="footer-column">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><a href="/">Home</a></li>
                        <li><a href="/skincare">Skincare</a></li>
                        <li><a href="/hair_body">Hair + Body</a></li>
                        <li><a href="/sets_collections">Sets & Collections</a></li>
                        <li><a href="/about">About</a></li>
                    </ul>
                </div>

                <div className="footer-column">
                    <h3>Contact Us</h3>
                    <p>Emails: asadebukhari04@gmail.com faizaalamawarraich@gmail.com</p>
                    <p>Phone: 0300-5584987</p>
                </div>

                <div className="footer-column">
                    <h3>Follow Us</h3>
                    <div className="social-icons">
                        {/* Replace href="#" with a real link or a button if necessary */}
                        <a href="https://instagram.com/skincarestore" target="_blank" rel="noopener noreferrer"><img src={instagram} alt="Instagram"/></a>
                        <a href="https://facebook.com/skincarestore" target="_blank" rel="noopener noreferrer"><img src={facebook} alt="Facebook"/></a>
                        <a href="https://twitter.com/skincarestore" target="_blank" rel="noopener noreferrer"><img src={twitter} alt="Twitter"/></a>
                    </div>
                </div>
            </div>

            {/* Copyright Notice */}
            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} GlowSense. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
