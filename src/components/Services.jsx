import React from 'react';
import { Drop, Sun, UserFocus, ShieldCheck, MagicWand, Hourglass } from 'phosphor-react';
import ServiceCard from './ServiceCard';
import './Services.css';

const Services = () => {
    const servicesData = [
        {
            icon: <Drop size={32} />,
            title: "Acne Treatment",
            description: "Effective, personalized solutions for clear, healthy skin."
        },
        {
            icon: <Sun size={32} />,
            title: "Laser Therapy",
            description: "Advanced laser treatments for scars, pigmentation, and more."
        },
        {
            icon: <UserFocus size={32} />,
            title: "Hair Loss Treatment",
            description: "Restore your hair and confidence with proven medical therapies."
        },
        {
            icon: <ShieldCheck size={32} />,
            title: "Skin Allergy Treatment",
            description: "Identify triggers and manage skin allergies effectively."
        },
        {
            icon: <MagicWand size={32} />,
            title: "Cosmetic Dermatology",
            description: "Enhance your natural beauty with expert aesthetic procedures."
        },
        {
            icon: <Hourglass size={32} />,
            title: "Anti-aging & Fillers",
            description: "Rejuvenate your appearance with safe, non-surgical treatments."
        }
    ];

    return (
        <section className="section services-section" id="services">
            <div className="container">
                <div className="services-header">
                    <h2>Our Medical Services</h2>
                    <p>Comprehensive dermatological care tailored to your unique needs.</p>
                </div>
                <div className="services-grid">
                    {servicesData.map((service, index) => (
                        <ServiceCard
                            key={index}
                            icon={service.icon}
                            title={service.title}
                            description={service.description}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
