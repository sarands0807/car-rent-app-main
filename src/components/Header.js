import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css'; // Assuming you have a CSS file for styling

const Header = () => {
    return (
        <header>
            <nav>
                <ul>
                    <li><Link to="/" className="nav-btn">Home</Link></li>
                    <li><Link to="/about" className="nav-btn">About</Link></li>
                    <li><Link to="/register" className="nav-btn">Register</Link></li>
                    <li><Link to="/login" className="nav-btn">Login</Link></li>
                    <li><Link to="/dashboard" className="nav-btn">Dashboard</Link></li>
                </ul>
            </nav>
            <h1>Your Rent a Car Tagline Here</h1>
        </header>
    );
};

export default Header;