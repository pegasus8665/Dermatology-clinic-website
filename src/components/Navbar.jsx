import React, { useState } from 'react';
import { List, X, FirstAid } from 'phosphor-react';
import './Navbar.css';

const Navbar = () => {
    const [click, setClick] = useState(false);
    const handleClick = () => setClick(!click);
    const closeMobileMenu = () => setClick(false);

    return (
        <nav className="navbar">
            <div className="navbar-container container">
                <a href="/" className="nav-logo" onClick={closeMobileMenu}>
                    <FirstAid size={32} color="var(--color-primary)" weight="fill" />
                    <span style={{ color: 'var(--color-primary)' }}>Derm</span>
                    <span style={{ color: 'var(--color-secondary)' }}>Care</span>
                </a>
                <div className="mobile-icon" onClick={handleClick}>
                    {click ? <X size={32} /> : <List size={32} />}
                </div>
                <ul className={click ? 'nav-menu active' : 'nav-menu'}>
                    <li className="nav-item">
                        <a href="#home" className="nav-links" onClick={closeMobileMenu}>Home</a>
                    </li>
                    <li className="nav-item">
                        <a href="#about" className="nav-links" onClick={closeMobileMenu}>About</a>
                    </li>
                    <li className="nav-item">
                        <a href="#services" className="nav-links" onClick={closeMobileMenu}>Services</a>
                    </li>
                    <li className="nav-item">
                        <a href="#gallery" className="nav-links" onClick={closeMobileMenu}>Gallery</a>
                    </li>
                    <li className="nav-item">
                        <a href="#testimonials" className="nav-links" onClick={closeMobileMenu}>Testimonials</a>
                    </li>
                    <li className="nav-item btn-nav">
                        {/* Mobile only button in list if needed, or desktop styled via css */}
                        <a href="#contact" className="btn btn-primary" onClick={closeMobileMenu}>Book Appointment</a>
                    </li>
                </ul>
            </div>
        </nav>
    )
}

export default Navbar;
