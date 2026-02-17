import React from 'react';
import { FacebookLogo, InstagramLogo, TwitterLogo, MapPin, Phone, Envelope } from 'phosphor-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer" id="contact">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-section brand-section">
                        <a href="#" className="footer-logo">
                            <span style={{ color: 'var(--color-bg-alt)' }}>Derm</span>
                            <span style={{ color: 'var(--color-secondary)' }}>Care</span>
                        </a>
                        <p className="footer-desc">
                            Leading dermatology clinic providing advanced skin care solutions tailored to your needs.
                        </p>
                        <div className="social-icons">
                            <a href="#"><FacebookLogo size={24} weight="fill" /></a>
                            <a href="#"><InstagramLogo size={24} weight="fill" /></a>
                            <a href="#"><TwitterLogo size={24} weight="fill" /></a>
                        </div>
                    </div>

                    <div className="footer-section links-section">
                        <h3>Quick Links</h3>
                        <ul>
                            <li><a href="#home">Home</a></li>
                            <li><a href="#about">About Us</a></li>
                            <li><a href="#services">Services</a></li>
                            <li><a href="#gallery">Gallery</a></li>
                            <li><a href="#testimonials">Testimonials</a></li>
                        </ul>
                    </div>

                    <div className="footer-section contact-section">
                        <h3>Contact Us</h3>
                        <div className="contact-item">
                            <MapPin size={24} />
                            <p>123 Medical Park, Suite 400<br />New York, NY 10001</p>
                        </div>
                        <div className="contact-item">
                            <Phone size={24} />
                            <p>+1 (555) 123-4567</p>
                        </div>
                        <div className="contact-item">
                            <Envelope size={24} />
                            <p>info@dermcare.com</p>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} DermCare Clinic. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
