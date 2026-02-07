import React from 'react';
import './DestinationCard.css';

const DestinationCard = ({ destination }) => {
  return (
    <div className="destination-card">
      <div className="card-image-container">
        <img src={destination.image} alt={destination.name} className="card-image" />
        <div className="card-badge">{destination.type}</div>
      </div>
      
      <div className="card-content">
        <h3 className="card-title">{destination.name}</h3>
        <p className="card-description">{destination.description}</p>
        
        <div className="card-details">
          <div className="detail-item">
            <span className="detail-icon">⏱️</span>
            <span>{destination.duration}</span>
          </div>
          <div className="detail-item">
            <span className="detail-icon">⭐</span>
            <span>{destination.rating}</span>
          </div>
        </div>
        
        <div className="card-footer">
          <div className="price">
            <span className="price-label">From</span>
            <span className="price-amount">${destination.price}</span>
          </div>
          <button className="btn-book">Book Now</button>
        </div>
      </div>
    </div>
  );
};

export default DestinationCard;