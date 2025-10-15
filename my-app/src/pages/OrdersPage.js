import FilterBar from '../Componets/FilterBar/FilterBar';
import OrdersList from '../Componets/OrdersList/OrdersList';
import OrderDetails from '../Componets/OrderDetails/OrderDetails';
import './OrdersPage.css';

const OrdersPage = () => {
  return (
    <div className="orders-page">
      <header className="page-header">
        <div>
          <h1>Orders</h1>
          <p>Manage all your orders here.</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-secondary">View Drafts</button>
          <button className="btn btn-secondary">Export CSV</button>
          <button className="btn btn-primary">+ Create new order</button>
        </div>
      </header>

      <FilterBar />

      <main className="orders-content">
        <div className="orders-list-wrapper">
          <OrdersList/>
        </div>
        <div className="order-details-wrapper">
          <OrderDetails />
        </div>
      </main>
    </div>
  );
};

export default OrdersPage;