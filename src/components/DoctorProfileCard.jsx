import React from 'react';
import './DoctorProfileCard.css';

const DoctorProfileCard = ({ image, name, qualification, specialization }) => {
    return (
        <div className="doctor-card">
            <div className="doctor-img-container">
                <img src={image} alt={name} className="doctor-img" />
            </div>
            <div className="doctor-info">
                <h3 className="doctor-name">{name}</h3>
                <p className="doctor-qualification">{qualification}</p>
                <p className="doctor-specialization">{specialization}</p>
            </div>
        </div>
    );
};

export default DoctorProfileCard;
