import { useState } from 'react'
import './Filters.css'

function Filters({ filters, onFilterChange, categories, locations }) {
  const handleCategoryChange = (e) => {
    onFilterChange({ ...filters, category: e.target.value })
  }

  const handleLocationChange = (e) => {
    onFilterChange({ ...filters, location: e.target.value })
  }

  const handleAvailabilityChange = (e) => {
    onFilterChange({ ...filters, availability: e.target.value })
  }

  const handlePriceChange = (e) => {
    onFilterChange({ ...filters, maxPrice: Number(e.target.value) })
  }

  const resetFilters = () => {
    onFilterChange({
      category: 'all',
      location: 'all',
      availability: 'all',
      maxPrice: 25000,
    })
  }

  return (
    <div className="filters-container">
      <div className="filters-header">
        <h2>🔍 Filter Machines</h2>
      </div>

      <div className="filters-grid">
        <div className="filter-group">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            value={filters.category}
            onChange={handleCategoryChange}
          >
            <option value="all">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="location">Location</label>
          <select
            id="location"
            value={filters.location}
            onChange={handleLocationChange}
          >
            <option value="all">All Locations</option>
            {locations.map(loc => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="availability">Availability</label>
          <select
            id="availability"
            value={filters.availability}
            onChange={handleAvailabilityChange}
          >
            <option value="all">All</option>
            <option value="available">Available</option>
            <option value="unavailable">Unavailable</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="price">
            Max Price: ₹{filters.maxPrice.toLocaleString()}/day
          </label>
          <input
            type="range"
            id="price"
            min="5000"
            max="25000"
            step="1000"
            value={filters.maxPrice}
            onChange={handlePriceChange}
            className="price-slider"
          />
        </div>
      </div>

      <div className="filters-actions">
        <button onClick={resetFilters} className="reset-btn">
          Reset Filters
        </button>
      </div>
    </div>
  )
}

export default Filters
