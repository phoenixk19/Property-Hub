import React from 'react';
import { Link } from 'react-router-dom';
import { FaBed, FaBath, FaRulerCombined, FaMapMarkerAlt, FaStar } from 'react-icons/fa';
import './PropertyCard.css';

const PropertyCard = ({ property, className = '', style = {} }) => {
  return (
    <div className={`property-card ${className}`} style={style}>
      <div className="property-image">
        <img src={property.image} alt={property.title} />
        <div className="property-overlay">
          <div className="property-rating">
            <FaStar />
            <span>{property.rating}</span>
          </div>
          <Link to={`/property/${property.id}`} className="view-details-btn">
            View Details
          </Link>
        </div>
      </div>
      
      <div className="property-info">
        <div className="property-header">
          <h3 className="property-title">{property.title}</h3>
          <div className="property-price">{property.price}</div>
        </div>
        
        <div className="property-location">
          <FaMapMarkerAlt />
          <span>{property.location}</span>
        </div>
        
        <div className="property-features">
          <div className="feature">
            <FaBed />
            <span>{property.beds} Beds</span>
          </div>
          <div className="feature">
            <FaBath />
            <span>{property.baths} Baths</span>
          </div>
          <div className="feature">
            <FaRulerCombined />
            <span>{property.sqft} sqft</span>
          </div>
        </div>
        
        <div className="property-actions">
          <Link to={`/property/${property.id}`} className="btn btn-primary">
            View Details
          </Link>
          <button className="btn btn-secondary">
            Contact Agent
          </button>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard; 