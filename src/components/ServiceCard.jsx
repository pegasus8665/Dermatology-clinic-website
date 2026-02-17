import React from 'react';
import { ArrowRight } from 'phosphor-react';

const ServiceCard = ({ icon, title, description }) => {
    return (
        <div className="service-card">
            <div className="service-icon">
                {icon}
            </div>
            <h3 className="service-title">{title}</h3>
            <p className="service-desc">{description}</p>
            <a href="#" className="service-link">
                Learn More <ArrowRight size={16} />
            </a>
        </div>
    );
};

export default ServiceCard;
