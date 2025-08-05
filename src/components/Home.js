import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaSearch, FaMapMarkerAlt, FaBed, FaBath, FaRulerCombined, FaStar } from 'react-icons/fa';
import PropertyCard from './PropertyCard';
import './Home.css';

const Home = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const featuredProperties = [
    {
      id: 1,
      title: "Modern Downtown Apartment",
      price: "$450,000",
      location: "Downtown, City Center",
      beds: 3,
      baths: 2,
      sqft: 1200,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop"
    },
    {
      id: 2,
      title: "Luxury Villa with Pool",
      price: "$850,000",
      location: "Beverly Hills, CA",
      beds: 4,
      baths: 3,
      sqft: 2800,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=400&h=300&fit=crop"
    },
    {
      id: 3,
      title: "Cozy Family Home",
      price: "$320,000",
      location: "Suburban Area",
      beds: 3,
      baths: 2,
      sqft: 1600,
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=300&fit=crop"
    }
  ];

  const stats = [
    { number: "500+", label: "Properties Sold" },
    { number: "50+", label: "Happy Clients" },
    { number: "10+", label: "Years Experience" },
    { number: "24/7", label: "Support Available" }
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className={`hero-text ${isVisible ? 'fade-in' : ''}`}>
            <h1>Find Your Dream Property</h1>
            <p>Discover the perfect home with our extensive collection of properties across the city</p>
            
            <div className="search-box">
              <div className="search-input">
                <FaMapMarkerAlt className="search-icon" />
                <input type="text" placeholder="Enter location..." />
              </div>
              <div className="search-input">
                <FaSearch className="search-icon" />
                <select>
                  <option>Property Type</option>
                  <option>Apartment</option>
                  <option>House</option>
                  <option>Villa</option>
                </select>
              </div>
              <button className="btn btn-primary search-btn">
                <FaSearch />
                Search Properties
              </button>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className={`floating-card ${isVisible ? 'slide-up' : ''}`}>
            <div className="card-content">
              <h3>Featured Property</h3>
              <p>Luxury Villa with Ocean View</p>
              <span className="price">$1,200,000</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className={`stat-item ${isVisible ? 'scale-in' : ''}`} style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Featured Properties</h2>
            <p className="section-subtitle">Handpicked properties for you</p>
          </div>
          
          <div className="properties-grid">
            {featuredProperties.map((property, index) => (
              <PropertyCard 
                key={property.id} 
                property={property} 
                className={isVisible ? 'slide-up' : ''}
                style={{ animationDelay: `${index * 0.2}s` }}
              />
            ))}
          </div>
          
          <div className="view-all-container">
            <Link to="/properties" className="btn btn-secondary">
              View All Properties
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Services</h2>
            <p className="section-subtitle">Comprehensive real estate solutions</p>
          </div>
          
          <div className="services-grid">
            <div className={`service-card ${isVisible ? 'fade-in' : ''}`}>
              <div className="service-icon">
                <FaSearch />
              </div>
              <h3>Property Search</h3>
              <p>Find your perfect property with our advanced search tools and filters.</p>
            </div>
            
            <div className={`service-card ${isVisible ? 'fade-in' : ''}`} style={{ animationDelay: '0.2s' }}>
              <div className="service-icon">
                <FaMapMarkerAlt />
              </div>
              <h3>Location Analysis</h3>
              <p>Get detailed insights about neighborhoods, schools, and amenities.</p>
            </div>
            
            <div className={`service-card ${isVisible ? 'fade-in' : ''}`} style={{ animationDelay: '0.4s' }}>
              <div className="service-icon">
                <FaStar />
              </div>
              <h3>Expert Consultation</h3>
              <p>Work with our experienced real estate professionals for guidance.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home; 