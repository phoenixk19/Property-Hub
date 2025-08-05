import React, { useState, useEffect } from 'react';
import { FaSearch, FaFilter, FaMapMarkerAlt, FaBed, FaBath, FaRulerCombined } from 'react-icons/fa';
import PropertyCard from './PropertyCard';
import './PropertyList.css';

const PropertyList = () => {
  const [properties, setProperties] = useState([]);
  const [filteredProperties, setFilteredProperties] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [priceRange, setPriceRange] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading properties
    setTimeout(() => {
      const mockProperties = [
        {
          id: 1,
          title: "Modern Downtown Apartment",
          price: "$450,000",
          location: "Downtown, City Center",
          beds: 3,
          baths: 2,
          sqft: 1200,
          rating: 4.8,
          type: "Apartment",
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
          type: "Villa",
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
          type: "House",
          image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=300&fit=crop"
        },
        {
          id: 4,
          title: "Penthouse with City View",
          price: "$1,200,000",
          location: "Financial District",
          beds: 4,
          baths: 3,
          sqft: 2200,
          rating: 4.9,
          type: "Apartment",
          image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=300&fit=crop"
        },
        {
          id: 5,
          title: "Beachfront Condo",
          price: "$680,000",
          location: "Ocean Drive",
          beds: 2,
          baths: 2,
          sqft: 1100,
          rating: 4.6,
          type: "Condo",
          image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=300&fit=crop"
        },
        {
          id: 6,
          title: "Mountain View Cabin",
          price: "$420,000",
          location: "Mountain Resort",
          beds: 3,
          baths: 2,
          sqft: 1800,
          rating: 4.5,
          type: "Cabin",
          image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=300&fit=crop"
        }
      ];
      setProperties(mockProperties);
      setFilteredProperties(mockProperties);
      setLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    filterProperties();
  }, [searchTerm, priceRange, propertyType, properties]);

  const filterProperties = () => {
    let filtered = properties;

    if (searchTerm) {
      filtered = filtered.filter(property =>
        property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.location.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (priceRange) {
      const maxPrice = parseInt(priceRange.replace(/[^0-9]/g, ''));
      filtered = filtered.filter(property => {
        const propertyPrice = parseInt(property.price.replace(/[^0-9]/g, ''));
        return propertyPrice <= maxPrice;
      });
    }

    if (propertyType) {
      filtered = filtered.filter(property => property.type === propertyType);
    }

    setFilteredProperties(filtered);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setPriceRange('');
    setPropertyType('');
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading"></div>
        <p>Loading properties...</p>
      </div>
    );
  }

  return (
    <div className="property-list">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">All Properties</h1>
          <p className="page-subtitle">Find your perfect property from our extensive collection</p>
        </div>

        {/* Filters */}
        <div className="filters-section">
          <div className="filters-grid">
            <div className="filter-group">
              <FaSearch className="filter-icon" />
              <input
                type="text"
                placeholder="Search by location or property name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="filter-input"
              />
            </div>

            <div className="filter-group">
              <FaFilter className="filter-icon" />
              <select
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                className="filter-select"
              >
                <option value="">All Types</option>
                <option value="Apartment">Apartment</option>
                <option value="House">House</option>
                <option value="Villa">Villa</option>
                <option value="Condo">Condo</option>
                <option value="Cabin">Cabin</option>
              </select>
            </div>

            <div className="filter-group">
              <FaRulerCombined className="filter-icon" />
              <select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className="filter-select"
              >
                <option value="">Any Price</option>
                <option value="$300,000">Under $300,000</option>
                <option value="$500,000">Under $500,000</option>
                <option value="$750,000">Under $750,000</option>
                <option value="$1,000,000">Under $1,000,000</option>
              </select>
            </div>

            <button onClick={clearFilters} className="btn btn-secondary clear-filters">
              Clear Filters
            </button>
          </div>
        </div>

        {/* Results */}
        <div className="results-section">
          <div className="results-header">
            <h3>{filteredProperties.length} Properties Found</h3>
          </div>

          {filteredProperties.length === 0 ? (
            <div className="no-results">
              <FaSearch className="no-results-icon" />
              <h3>No properties found</h3>
              <p>Try adjusting your search criteria or filters</p>
              <button onClick={clearFilters} className="btn btn-primary">
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="properties-grid">
              {filteredProperties.map((property, index) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  className="slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PropertyList; 