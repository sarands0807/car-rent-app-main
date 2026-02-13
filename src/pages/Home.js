import React from 'react';
import VehicleCard from '../components/VehicleCard';
import sampleCars from '../data/sampleCars';
import './Home.css';

const Home = () => {
    return (
        <div>
            <div className="hero">
                <div className="hero-content hero-left">
                    <h1 className="hero-title">“Unleash the Road Ahead”</h1>
                    <p className="hero-subtitle">Experience luxury, comfort, and adventure with every ride.<br />
                    <span className="hero-highlight">Your journey, your style, your car.</span></p>
                    <button className="cta-btn">Book Now</button>
                </div>
                <div className="hero-images hero-center">
                    {sampleCars.slice(0, 3).map(car => (
                        <img key={car.id} src={car.imageUrl} alt={car.brand + ' ' + car.model} className="hero-car-img" />
                    ))}
                </div>
                <div className="hero-content hero-right">
                    <h1 className="hero-title">“Drive with Confidence”</h1>
                    <p className="hero-subtitle">Choose from our premium fleet and enjoy hassle-free booking.<br />
                    <span className="hero-highlight">Best prices, best service, best cars.</span></p>
                    <button className="cta-btn">Explore Fleet</button>
                </div>
            </div>
            <section className="showcase">
                <h2>Our Fleet</h2>
                <div className="vehicle-list">
                    {sampleCars.map(car => (
                        <VehicleCard key={car.id} vehicle={car} />
                    ))}
                </div>
            </section>

            <section className="features-section">
                <h2>Why Choose Us?</h2>
                <ul className="features-list">
                    <li>Wide selection of luxury, economy, and family cars</li>
                    <li>Instant online booking and confirmation</li>
                    <li>Transparent pricing with no hidden fees</li>
                    <li>24/7 customer support</li>
                    <li>Strict hygiene and safety standards</li>
                </ul>
            </section>

            <section className="benefits-section">
                <h2>Benefits of Our Service</h2>
                <div className="benefits-list">
                    <div className="benefit-card">
                        <h3>Easy Booking</h3>
                        <p>Book your car in just a few clicks with our user-friendly platform.</p>
                    </div>
                    <div className="benefit-card">
                        <h3>Flexible Rentals</h3>
                        <p>Choose from daily, weekly, or monthly rental options to suit your needs.</p>
                    </div>
                    <div className="benefit-card">
                        <h3>Trusted by Customers</h3>
                        <p>Thousands of happy customers have rated us 5 stars for our service and reliability.</p>
                    </div>
                </div>
            </section>

            <section className="testimonials-section">
                <h2>What Our Customers Say</h2>
                <div className="testimonials-list">
                    <div className="testimonial-card">
                        <p>“Booking was so easy and the car was spotless. Highly recommend!”</p>
                        <span>- Priya S.</span>
                    </div>
                    <div className="testimonial-card">
                        <p>“Great prices, great cars, and amazing support. Will book again!”</p>
                        <span>- Rahul M.</span>
                    </div>
                    <div className="testimonial-card">
                        <p>“The best rental experience I’ve ever had!”</p>
                        <span>- Anjali K.</span>
                    </div>
                </div>
            </section>

            <section className="booking-cta">
                <h2>Ready to Ride?</h2>
                <p>Choose your car and book instantly with our seamless process.</p>
                <button className="cta-btn">Start Booking</button>
            </section>
        </div>
    );
};

export default Home;