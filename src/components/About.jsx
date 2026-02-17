import React from 'react';
import DoctorProfileCard from './DoctorProfileCard';
import './About.css';
import doctorMale from '../assets/doctor-male.png';
import doctorFemale from '../assets/doctor-female.png';

const About = () => {
    return (
        <section className="section about-section" id="about">
            <div className="container">
                <div className="services-header"> {/* Reusing reuseable header class if compatible, or new one */}
                    <div className="text-center" style={{ marginBottom: '3rem' }}>
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>About Our Clinic</h2>
                        <p style={{ color: 'var(--color-text-light)' }}>Dedicated to providing exceptional dermatological care.</p>
                    </div>
                </div>

                <div className="about-content">
                    <div className="about-text">
                        <h3 style={{ fontSize: '1.75rem', marginBottom: '1rem', color: 'var(--color-primary)' }}>Our Mission & Vision</h3>
                        <p>At DermCare, our mission is to deliver comprehensive, personalized skin care solutions using the latest medical advancements. We believe that healthy skin is the foundation of confidence and well-being.</p>

                        <div className="mission-vision">
                            <div className="mv-box">
                                <h3>Our Mission</h3>
                                <p>To provide accessible, high-quality dermatological care with compassion and integrity.</p>
                            </div>
                            <div className="mv-box">
                                <h3>Our Vision</h3>
                                <p>To be the leading dermatology center known for excellence in patient care and innovation.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="doctors-section">
                    <h3 className="text-center" style={{ marginBottom: '2rem', fontSize: '2rem', color: 'var(--color-primary)' }}>Meet Our Experts</h3>
                    <div className="doctors-grid">
                        <DoctorProfileCard
                            image={doctorMale}
                            name="Dr. James Wilson"
                            qualification="MD, FAAD"
                            specialization="Cosmetic & Laser Dermatology"
                        />
                        <DoctorProfileCard
                            image={doctorFemale}
                            name="Dr. Sarah Chen"
                            qualification="MBBS, DVD"
                            specialization="Clinical Dermatology & Trichology"
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About;
