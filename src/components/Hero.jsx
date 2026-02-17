import React from 'react';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero" id="home">
            <div className="container">
                <div className="hero-content">
                    <h1 className="hero-title">Advanced Skin Care You Can Trust</h1>
                    <p className="hero-subtitle">Experience world-class dermatology services with our team of certified experts. From medical treatments to cosmetic enhancements, your skin deserves the best.</p>
                    <div className="hero-btns">
                        <a href="#appointment" className="btn btn-primary">Book Appointment</a>
                        <a href="#contact" className="btn btn-outline">Contact Now</a>
                    </div>

                    <div className="hero-highlights">
                        <div className="highlight-item">
                            <h3>15+</h3>
                            <p>Years Experience</p>
                        </div>
                        <div className="highlight-item">
                            <h3>50+</h3>
                            <p>Certified Doctors</p>
                        </div>
                        <div className="highlight-item">
                            <h3>10k+</h3>
                            <p>Happy Patients</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero;
