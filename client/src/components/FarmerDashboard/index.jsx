
import React from "react";
import "./index.css";

class FarmerDashboard extends React.Component {
  getMyProducts() {
    const { products, user } = this.props;

    return (products || []).filter((product) => {
      const farmerId =
        product.farmer?._id ||
        product.farmerId ||
        product.farmer;

      return farmerId?.toString() === user?._id?.toString();
    });
  }

  getTotalStock(products) {
    return products.reduce(
      (total, product) => total + Number(product.quantity || 0),
      0
    );
  }

  getInventoryValue(products) {
    return products.reduce(
      (total, product) =>
        total +
        Number(product.price || 0) *
          Number(product.quantity || 0),
      0
    );
  }

  render() {
    const {
      user,
      onNavigate,
      onDeleteProduct,
      renderProductImage,
    } = this.props;

    const myProducts = this.getMyProducts();
    const totalStock = this.getTotalStock(myProducts);
    const inventoryValue = this.getInventoryValue(myProducts);

    return (
      <div className="farmer-dashboard">
        <div className="farmer-dashboard-header">
          <div>
            <p className="farmer-dashboard-eyebrow">
              FARMER WORKSPACE
            </p>

            <h1>
              Welcome back, {user?.name || "Farmer"}!
            </h1>

            <p className="farmer-dashboard-subtitle">
              Manage your farm products and keep your inventory
              up to date.
            </p>
          </div>

          <button
            className="farmer-add-product-btn"
            onClick={() => onNavigate("add-product")}
          >
            <span>+</span> Add New Product
          </button>
        </div>

        <div className="farmer-stats-grid">
          <div className="farmer-stat-card">
            <div className="farmer-stat-icon green-icon">📦</div>
            <div>
              <p>Total Products</p>
              <h2>{myProducts.length}</h2>
            </div>
          </div>

          <div className="farmer-stat-card">
            <div className="farmer-stat-icon yellow-icon">🌾</div>
            <div>
              <p>Total Stock</p>
              <h2>{totalStock}</h2>
            </div>
          </div>

          <div className="farmer-stat-card">
            <div className="farmer-stat-icon blue-icon">💰</div>
            <div>
              <p>Inventory Value</p>
              <h2>₹{inventoryValue.toLocaleString("en-IN")}</h2>
            </div>
          </div>
        </div>

        <div className="farmer-products-section">
          <div className="farmer-section-heading">
            <div>
              <h2>My Products</h2>
              <p>Manage the products listed in your store.</p>
            </div>

            <button
              className="farmer-view-products-btn"
              onClick={() => onNavigate("products")}
            >
              View Marketplace →
            </button>
          </div>

          {myProducts.length === 0 ? (
            <div className="farmer-empty-state">
              <div className="farmer-empty-icon">🌱</div>
              <h3>No products listed yet</h3>
              <p>
                Start selling your fresh farm products by adding
                your first product.
              </p>

              <button
                onClick={() => onNavigate("add-product")}
              >
                Add Your First Product
              </button>
            </div>
          ) : (
            <div className="farmer-products-grid">
              {myProducts.map((product) => (
                <div
                  className="farmer-product-card"
                  key={product._id}
                >
                  <div className="farmer-product-image">
                    {renderProductImage
                      ? renderProductImage(product)
                      : (
                        <div className="farmer-image-placeholder">
                          🌿
                        </div>
                      )}
                  </div>

                  <div className="farmer-product-content">
                    <span className="farmer-product-category">
                      {product.category || "Farm Product"}
                    </span>

                    <h3>{product.name}</h3>

                    <div className="farmer-product-details">
                      <span>Price</span>
                      <strong>₹{product.price}</strong>
                    </div>

                    <div className="farmer-product-details">
                      <span>Available Stock</span>
                      <strong>{product.quantity || 0}</strong>
                    </div>

                    <div className="farmer-product-actions">
                      <button
                        className="farmer-edit-btn"
                        onClick={() =>
                          onNavigate("add-product", product)
                        }
                      >
                        Manage
                      </button>

                      <button
                        className="farmer-delete-btn"
                        onClick={() => {
                          if (
                            window.confirm(
                              "Are you sure you want to delete this product?"
                            )
                          ) {
                            onDeleteProduct(product._id);
                          }
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }
}

export default FarmerDashboard;
