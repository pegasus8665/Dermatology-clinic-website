import React, { useState } from 'react';
import { ArrowsLeftRight } from 'phosphor-react';
import './BeforeAfterSlider.css';

const BeforeAfterSlider = ({ beforeImage, afterImage }) => {
    const [sliderPos, setSliderPos] = useState(50);

    const handleInput = (e) => {
        setSliderPos(e.target.value);
    };

    return (
        <div className="slider-container">
            <div
                className="slider-img img-background"
                style={{ backgroundImage: `url(${afterImage})` }}
            ></div>
            <div
                className="slider-img img-foreground"
                style={{
                    backgroundImage: `url(${beforeImage})`,
                    width: `${sliderPos}%`
                }}
            ></div>
            <input
                type="range"
                min="0"
                max="100"
                value={sliderPos}
                onChange={handleInput}
                className="slider-range"
            />
            <div className="slider-handle" style={{ left: `${sliderPos}%` }}>
                <div className="handle-circle">
                    <ArrowsLeftRight size={24} weight="bold" />
                </div>
            </div>
            <div className="slider-label label-before">Before</div>
            <div className="slider-label label-after">After</div>
        </div>
    )
}

export default BeforeAfterSlider;
