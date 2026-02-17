import React, { useState } from 'react';
import './AppointmentForm.css';

const AppointmentForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        date: '',
        service: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Thank you for your request. We will contact you shortly!');
        setFormData({
            name: '',
            phone: '',
            email: '',
            date: '',
            service: '',
            message: ''
        });
    };

    return (
        <section className="section appointment-section" id="appointment">
            <div className="container">
                <div className="appointment-wrapper">
                    <div className="appointment-info">
                        <h2>Book Your Appointment</h2>
                        <p>Detailed consultation with our experts to understand your skin concerns.</p>
                        <div className="info-item">
                            <h3>Working Hours</h3>
                            <p>Mon - Fri: 9:00 AM - 6:00 PM</p>
                            <p>Saturday: 10:00 AM - 4:00 PM</p>
                            <p>Sunday: Closed</p>
                        </div>
                    </div>

                    <form className="appointment-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="name">Full Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group-row">
                            <div className="form-group">
                                <label htmlFor="phone">Phone Number</label>
                                <input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="email">Email Address</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>
                        <div className="form-group-row">
                            <div className="form-group">
                                <label htmlFor="date">Preferred Date</label>
                                <input
                                    type="date"
                                    id="date"
                                    name="date"
                                    value={formData.date}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="service">Service Needed</label>
                                <select
                                    id="service"
                                    name="service"
                                    value={formData.service}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select Service</option>
                                    <option value="Acne Treatment">Acne Treatment</option>
                                    <option value="Laser Therapy">Laser Therapy</option>
                                    <option value="Hair Treatment">Hair Treatment</option>
                                    <option value="Cosmetic">Cosmetic procedures</option>
                                    <option value="Consultation">General Consultation</option>
                                </select>
                            </div>
                        </div>
                        <div className="form-group">
                            <label htmlFor="message">Additional Message</label>
                            <textarea
                                id="message"
                                name="message"
                                rows="4"
                                value={formData.message}
                                onChange={handleChange}
                            ></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary btn-block">Submit Request</button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default AppointmentForm;
