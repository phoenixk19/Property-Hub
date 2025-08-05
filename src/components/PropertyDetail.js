import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaBed, FaBath, FaRulerCombined, FaMapMarkerAlt, FaStar, FaPhone, FaEnvelope, FaHeart, FaShare } from 'react-icons/fa';
import './PropertyDetail.css';

const PropertyDetail = () => {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    // Simulate loading property details
    setTimeout(() => {
      const mockProperty = {
        id: parseInt(id),
        title: "Luxury Villa with Ocean View",
        price: "$1,200,000",
        location: "Beverly Hills, CA",
        beds: 4,
        baths: 3,
        sqft: 2800,
        rating: 4.9,
        type: "Villa",
        description: "This stunning luxury villa offers breathtaking ocean views and modern amenities. Located in the prestigious Beverly Hills area, this property features high-end finishes, a gourmet kitchen, and a private pool. Perfect for those seeking luxury living with all the comforts of home.",
        features: [
          "Ocean View",
          "Private Pool",
          "Gourmet Kitchen",
          "Smart Home System",
          "Wine Cellar",
          "Home Theater",
          "Garden",
          "Garage"
        ],
        images: [
          "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800&h=600&fit=crop",
          "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop",
          "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop",
          "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=600&fit=crop"
        ],
        agent: {
          name: "Sarah Johnson",
          phone: "+1 (555) 123-4567",
          email: "sarah.johnson@propertyhub.com",
          image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
        }
      };
      setProperty(mockProperty);
      setLoading(false);
    }, 1000);
  }, [id]);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading"></div>
        <p>Loading property details...</p>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="error-container">
        <h2>Property not found</h2>
        <p>The property you're looking for doesn't exist.</p>
        <Link to="/properties" className="btn btn-primary">
          Back to Properties
        </Link>
      </div>
    );
  }

  return (
    <div className="property-detail">
      <div className="container">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/properties">Properties</Link>
          <span>/</span>
          <span>{property.title}</span>
        </div>

        {/* Property Header */}
        <div className="property-header">
          <div className="property-title-section">
            <h1>{property.title}</h1>
            <div className="property-location">
              <FaMapMarkerAlt />
              <span>{property.location}</span>
            </div>
            <div className="property-rating">
              <FaStar />
              <span>{property.rating}</span>
              <span className="rating-text">Excellent</span>
            </div>
          </div>
          <div className="property-price-section">
            <div className="price">{property.price}</div>
            <div className="property-actions">
              <button className="btn btn-secondary">
                <FaHeart />
                Save
              </button>
              <button className="btn btn-secondary">
                <FaShare />
                Share
              </button>
            </div>
          </div>
        </div>

        {/* Image Gallery */}
        <div className="image-gallery">
          <div className="main-image">
            <img src={property.images[activeImage]} alt={property.title} />
          </div>
          <div className="image-thumbnails">
            {property.images.map((image, index) => (
              <div
                key={index}
                className={`thumbnail ${index === activeImage ? 'active' : ''}`}
                onClick={() => setActiveImage(index)}
              >
                <img src={image} alt={`${property.title} ${index + 1}`} />
              </div>
            ))}
          </div>
        </div>

        {/* Property Content */}
        <div className="property-content">
          <div className="main-content">
            {/* Property Features */}
            <div className="property-features">
              <div className="feature">
                <FaBed />
                <span>{property.beds} Bedrooms</span>
              </div>
              <div className="feature">
                <FaBath />
                <span>{property.baths} Bathrooms</span>
              </div>
              <div className="feature">
                <FaRulerCombined />
                <span>{property.sqft} sqft</span>
              </div>
              <div className="feature">
                <FaMapMarkerAlt />
                <span>{property.type}</span>
              </div>
            </div>

            {/* Description */}
            <div className="description-section">
              <h2>Description</h2>
              <p>{property.description}</p>
            </div>

            {/* Amenities */}
            <div className="amenities-section">
              <h2>Amenities</h2>
              <div className="amenities-grid">
                {property.features.map((feature, index) => (
                  <div key={index} className="amenity">
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="sidebar">
            {/* Contact Agent */}
            <div className="contact-agent">
              <h3>Contact Agent</h3>
              <div className="agent-info">
                <img src={property.agent.image} alt={property.agent.name} />
                <div className="agent-details">
                  <h4>{property.agent.name}</h4>
                  <p>Real Estate Agent</p>
                </div>
              </div>
              <div className="contact-buttons">
                <button className="btn btn-primary">
                  <FaPhone />
                  Call Agent
                </button>
                <button className="btn btn-secondary">
                  <FaEnvelope />
                  Send Message
                </button>
              </div>
            </div>

            {/* Property Details */}
            <div className="property-details">
              <h3>Property Details</h3>
              <div className="detail-item">
                <span className="label">Type:</span>
                <span className="value">{property.type}</span>
              </div>
              <div className="detail-item">
                <span className="label">Price:</span>
                <span className="value">{property.price}</span>
              </div>
              <div className="detail-item">
                <span className="label">Bedrooms:</span>
                <span className="value">{property.beds}</span>
              </div>
              <div className="detail-item">
                <span className="label">Bathrooms:</span>
                <span className="value">{property.baths}</span>
              </div>
              <div className="detail-item">
                <span className="label">Square Feet:</span>
                <span className="value">{property.sqft}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetail; 