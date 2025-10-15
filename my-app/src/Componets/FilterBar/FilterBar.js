import React from 'react';
import './FilterBar.css';

const FilterBar = () => {
  return (
    <div className="filter-bar-container">
      <div className="filter-bar">
        <input type="text" placeholder="Order ID" className="filter-input" />
        <select className="filter-select">
          <option>Filter by Domicile</option>
        </select>
        <select className="filter-select">
          <option>Filter by Company</option>
        </select>
        <select className="filter-select">
          <option>Filter by Status</option>
        </select>
        <button className="btn btn-primary">Filter</button>
        <button className="btn btn-secondary">Clear Filter</button>
      </div>
    </div>
  );
};

export default FilterBar;