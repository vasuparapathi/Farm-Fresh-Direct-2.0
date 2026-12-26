
import React from "react";
import "./index.css";

class Orders extends React.Component {
  formatDate(date) {
    if (!date) return "Date unavailable";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }

  getOrderTotal(order) {
    if (order.totalAmount !== undefined) {
      return Number(order.totalAmount);
    }

    if (order.total !== undefined) {
      return Number(order.total);
    }

    return (order.items || []).reduce((total, item) => {
      const price = Number(item.price || item.product?.price || 0);
      const quantity = Number(item.quantity || 0);
      return total + price * quantity;
    }, 0);
  }

  render() {
    const { orders = [], onNavigate } = this.props;

    return (
      <div className="orders-page">
        <div className="orders-header">
          <div>
            <p className="orders-eyebrow">YOUR PURCHASES</p>
            <h1>My Orders</h1>
            <p>Track and review your marketplace purchases.</p>
          </div>

          <button onClick={() => onNavigate("products")}>
            Continue Shopping →
          </button>
        </div>

        {orders.length === 0 ? (
          <div className="orders-empty">
            <div className="orders-empty-icon">🛍️</div>
            <h2>No orders yet</h2>
            <p>
              Your orders will appear here after you purchase
              products from our marketplace.
            </p>

            <button onClick={() => onNavigate("products")}>
              Explore Products
            </button>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => {
              const items = order.items || [];

              return (
                <div className="order-card" key={order._id}>
                  <div className="order-card-header">
                    <div>
                      <span>ORDER ID</span>
                      <strong>
                        #{String(order._id || "").slice(-8).toUpperCase()}
                      </strong>
                    </div>

                    <div>
                      <span>ORDER DATE</span>
                      <strong>
                        {this.formatDate(
                          order.createdAt || order.orderDate
                        )}
                      </strong>
                    </div>

                    <div className="order-status">
                      <span>STATUS</span>
                      <strong>
                        {order.status || "Placed"}
                      </strong>
                    </div>
                  </div>

                  <div className="order-items">
                    {items.map((item, index) => {
                      const product = item.product || item;
                      const name =
                        product.name || item.name || "Farm Product";

                      return (
                        <div
                          className="order-item"
                          key={item._id || index}
                        >
                          <div className="order-item-image">
                            🌿
                          </div>

                          <div className="order-item-info">
                            <h3>{name}</h3>
                            <p>
                              Quantity: {item.quantity || 1}
                            </p>
                          </div>

                          <strong>
                            ₹
                            {Number(
                              item.price || product.price || 0
                            ).toLocaleString("en-IN")}
                          </strong>
                        </div>
                      );
                    })}
                  </div>

                  <div className="order-card-footer">
                    <span>Order Total</span>
                    <strong>
                      ₹
                      {this.getOrderTotal(order).toLocaleString(
                        "en-IN"
                      )}
                    </strong>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }
}

export default Orders;
