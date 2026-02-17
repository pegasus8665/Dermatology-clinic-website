import React, { useState } from 'react';
import BeforeAfterSlider from './BeforeAfterSlider';
import './Gallery.css';
import beforeImg from '../assets/before.png';
import afterImg from '../assets/after.png';

const Gallery = () => {
    const [filter, setFilter] = useState('All');

    const galleryData = [
        {
            id: 1,
            type: 'comparison',
            category: 'Acne',
            before: beforeImg,
            after: afterImg,
            title: 'Severe Acne Treatment'
        },
        {
            id: 2,
            type: 'image',
            category: 'Pigmentation',
            src: 'https://placehold.co/600x400/e0f7fa/006064?text=Pigmentation+Treatment',
            title: 'Melasma Correction'
        },
        {
            id: 3,
            type: 'image',
            category: 'Hair',
            src: 'https://placehold.co/600x400/fff3e0/e65100?text=Hair+Restoration',
            title: 'PRP Therapy'
        },
        {
            id: 4,
            type: 'image',
            category: 'Cosmetic',
            src: 'https://placehold.co/600x400/f3e5f5/4a148c?text=Botox+Results',
            title: 'Forehead Wrinkle Reduction'
        },
        {
            id: 5,
            type: 'image',
            category: 'Acne',
            src: 'https://placehold.co/600x400/ffebee/b71c1c?text=Acne+Scar+Removal',
            title: 'Laser Resurfacing'
        },
        {
            id: 6,
            type: 'image',
            category: 'Cosmetic',
            src: 'https://placehold.co/600x400/e8eaf6/1a237e?text=Lip+Fillers',
            title: 'Lip Augmentation'
        }
    ];

    const filters = ['All', 'Acne', 'Pigmentation', 'Hair', 'Cosmetic'];

    const filteredData = filter === 'All'
        ? galleryData
        : galleryData.filter(item => item.category === filter);

    return (
        <section className="section gallery-section" id="gallery">
            <div className="container">
                <div className="section-header text-center">
                    <h2>Real Results</h2>
                    <p>See the transformation stories of our happy patients.</p>
                </div>

                <div className="gallery-filters">
                    {filters.map(f => (
                        <button
                            key={f}
                            className={`filter-btn ${filter === f ? 'active' : ''}`}
                            onClick={() => setFilter(f)}
                        >
                            {f}
                        </button>
                    ))}
                </div>

                <div className="gallery-grid">
                    {filteredData.map(item => (
                        <div key={item.id} className="gallery-item">
                            {item.type === 'comparison' ? (
                                <div className="comparison-wrapper">
                                    <BeforeAfterSlider beforeImage={item.before} afterImage={item.after} />
                                </div>
                            ) : (
                                <div className="gallery-img-card">
                                    <img src={item.src} alt={item.title} />
                                </div>
                            )}
                            <div className="gallery-info">
                                <h3>{item.title}</h3>
                                <span className="category-tag">{item.category}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Gallery;
