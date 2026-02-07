import React, { useState, useEffect } from 'react';
import { destinationsAPI } from '../services/api';
import DestinationCard from '../components/DestinationCard';
import './Home.css';

const Home = () => {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDestinations();
  }, []);

  const fetchDestinations = async () => {
    try {
      const response = await destinationsAPI.getAll();
      setDestinations(response.data.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load destinations');
      setLoading(false);
    }
  };

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Discover Your Next Adventure</h1>
          <p className="hero-subtitle">
            Explore the world's most amazing destinations with exclusive travel packages
          </p>
          <div className="search-bar">
            <input 
              type="text" 
              placeholder="Where do you want to go?" 
              className="search-input"
            />
            <button className="search-button">Search</button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🌍</div>
              <h3>100+ Destinations</h3>
              <p>Choose from hundreds of beautiful locations worldwide</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h3>Best Prices</h3>
              <p>Guaranteed best prices with exclusive deals</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🛡️</div>
              <h3>Safe & Secure</h3>
              <p>Book with confidence, your safety is our priority</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⭐</div>
              <h3>Top Rated</h3>
              <p>Verified reviews from real travelers</p>
            </div>
          </div>
        </div>
      </section>

      {/* Destinations Section */}
      <section className="destinations">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Popular Destinations</h2>
            <p className="section-subtitle">
              Handpicked destinations for unforgettable experiences
            </p>
          </div>

          {loading && <div className="loading">Loading amazing destinations...</div>}
          {error && <div className="error">{error}</div>}

          <div className="destinations-grid">
            {destinations.map((destination) => (
              <DestinationCard key={destination.id} destination={destination} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="cta-content">
          <h2>Ready to Start Your Journey?</h2>
          <p>Join thousands of travelers who trust us for their adventures</p>
          <button className="cta-button">Get Started Today</button>
        </div>
      </section>
    </div>
  );
};

export default Home;