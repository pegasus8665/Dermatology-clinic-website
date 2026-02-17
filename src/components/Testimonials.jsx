import React from 'react';
import { Star } from 'phosphor-react';
import './Testimonials.css';

const Testimonials = () => {
    const testimonials = [
        {
            id: 1,
            name: "Emily R.",
            text: "I struggled with acne for years until I visited DermCare. Dr. Sarah's treatment plan was a game changer. My skin is finally clear!",
            rating: 5
        },
        {
            id: 2,
            name: "Michael T.",
            text: "Professional, clean, and efficient. The laser treatment for my scar worked wonders. Highly recommend this clinic.",
            rating: 5
        },
        {
            id: 3,
            name: "Jessica L.",
            text: "The staff is so friendly and the facility is beautiful. I had some fillers done and the results are so natural.",
            rating: 5
        }
    ];

    return (
        <section className="section testimonials-section" id="testimonials">
            <div className="container">
                <div className="section-header text-center">
                    <h2>Patient Stories</h2>
                    <p>Don't just take our word for it. Here's what our patients have to say.</p>
                </div>
                <div className="testimonials-grid">
                    {testimonials.map(item => (
                        <div key={item.id} className="testimonial-card">
                            <div className="stars">
                                {[...Array(item.rating)].map((_, i) => (
                                    <Star key={i} size={20} weight="fill" color="#FFD700" />
                                ))}
                            </div>
                            <p className="testimonial-text">"{item.text}"</p>
                            <h4 className="testimonial-name">- {item.name}</h4>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Testimonials;
