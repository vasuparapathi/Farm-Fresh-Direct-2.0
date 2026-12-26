
import React from "react";
import "./index.css";

class AdminDashboard extends React.Component {
  render() {
    const {
      user,
      products = [],
      orders = [],
      onNavigate,
    } = this.props;

    const totalStock = products.reduce(
      (sum, product) => sum + Number(product.quantity || 0),
      0
    );

    const marketplaceValue = products.reduce(
      (sum, product) =>
        sum +
        Number(product.price || 0) *
          Number(product.quantity || 0),
      0
    );

    return (
      <div className="admin-dashboard">
        <div className="admin-dashboard-header">
          <div>
            <p className="admin-eyebrow">ADMINISTRATION</p>
            <h1>Admin Dashboard</h1>
            <p>
              Welcome back, {user?.name || "Administrator"}.
              Here's your marketplace overview.
            </p>
          </div>

          <button
            className="admin-marketplace-btn"
            onClick={() => onNavigate("products")}
          >
            View Marketplace →
          </button>
        </div>

        <div className="admin-stats-grid">
          <div className="admin-stat-card">
            <div className="admin-stat-icon">📦</div>
            <div>
              <p>Total Products</p>
              <h2>{products.length}</h2>
            </div>
          </div>

          <div className="admin-stat-card">
            <div className="admin-stat-icon">🛒</div>
            <div>
              <p>Total Orders</p>
              <h2>{orders.length}</h2>
            </div>
          </div>

          <div className="admin-stat-card">
            <div className="admin-stat-icon">🌾</div>
            <div>
              <p>Total Stock</p>
              <h2>{totalStock}</h2>
            </div>
          </div>

          <div className="admin-stat-card">
            <div className="admin-stat-icon">💰</div>
            <div>
              <p>Inventory Value</p>
              <h2>
                ₹{marketplaceValue.toLocaleString("en-IN")}
              </h2>
            </div>
          </div>
        </div>

        <div className="admin-content-card">
          <div className="admin-content-heading">
            <div>
              <h2>Marketplace Products</h2>
              <p>Products currently listed by farmers.</p>
            </div>

            <button onClick={() => onNavigate("products")}>
              View All
            </button>
          </div>

          {products.length === 0 ? (
            <div className="admin-empty">
              No products are currently available.
            </div>
          ) : (
            <div className="admin-table-wrapper">
              <table className="admin-products-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock</th>
                  </tr>
                </thead>

                <tbody>
                  {products.map((product) => (
                    <tr key={product._id}>
                      <td>{product.name}</td>
                      <td>{product.category || "General"}</td>
                      <td>₹{product.price}</td>
                      <td>{product.quantity || 0}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="admin-quick-actions">
          <h2>Quick Actions</h2>

          <div className="admin-action-grid">
            <button onClick={() => onNavigate("products")}>
              <span>🌿</span>
              <strong>Browse Products</strong>
              <small>View marketplace listings</small>
            </button>

            <button onClick={() => onNavigate("orders")}>
              <span>📋</span>
              <strong>Manage Orders</strong>
              <small>View customer orders</small>
            </button>
          </div>
        </div>
      </div>
    );
  }
}

export default AdminDashboard;
