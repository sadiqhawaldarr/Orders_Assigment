import React from 'react';
import './OrdersList.css';

const OrdersList = () => {
  return (
    <div className="orders-list-container">
      <div className="orders-list-header">
        <h3>Orders</h3>
      </div>
      <div className="orders-list-body">
        
      </div>
       <div className="pagination">
          <button className="btn-pagination">Previous</button>
          <span>Page 1 of 10</span>
          <button className="btn-pagination">Next</button>
       </div>
    </div>
  );
};

export default OrdersList;