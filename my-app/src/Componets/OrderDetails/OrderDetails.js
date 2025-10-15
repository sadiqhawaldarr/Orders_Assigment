import React, {useState}from 'react';
import StatusBadge from '../common/StatusBadge';
import './OrderDetails.css';


const OrderDetails = () => {
   <div className="order-details-container placeholder">Select an order to see details</div>;
    const tabs = [
    "Order Details",
    "Order Requirements",
    "Contacts",
    "Documents",
    "Status History",
    "Account Manager",
  ];

    const [activeTab, setActiveTab] = useState(tabs[0]);


  return (
    <div className="order-details-container">
      <div className="details-header">
        <h2> <StatusBadge /></h2>
        <div className="details-header-actions">
          <button className="btn btn-secondary">Print</button>
          <button className="btn btn-secondary">Save as PDF</button>
        </div>
      </div>

      <div className="details-summary">
        <div className="summary-grid">
          <div><span>Placed by</span><strong>Customer</strong></div>
          <div><span>Requester</span><strong>Alex England</strong></div>
          <div><span>PO/External ID</span><strong>2122415485</strong></div>
          <div><span>Requester Email ID</span><strong>abc@xyz.com</strong></div>
          <div><span>Order Date</span><strong>Mar 20, 2024</strong></div>
          <div><span>Expected Date</span><strong>Mar 26, 2024</strong></div>
          <div><span>Completion Date</span><strong>Mar 26, 2024</strong></div>
          <div><span>Service Level</span><strong>Same Day Service</strong></div>
        </div>
        <div className="contact-card">
          <h4>Alex England</h4>
          <p className="contact-role">Primary</p>
          <p>2123874901</p>
          <p>alex@statefilings.com</p>
          <p>301 Mill Road Suite U-5 Hewlett, NY 11557</p>
        </div>
      </div>
      
<div className="details-tabs">
      {tabs.map((tabName) => (
        <button
          key={tabName}
          className={`tab-btn ${activeTab === tabName ? "active" : ""}`}
          onClick={() => setActiveTab(tabName)}
        >
          {tabName}
        </button>
      ))}
    </div>

      <div className="details-content">
        <div className="receipt-card">
          <h4>Receipt</h4>
          
        </div>
        <div className="history-card">
          <h4>Order History</h4>
          
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;