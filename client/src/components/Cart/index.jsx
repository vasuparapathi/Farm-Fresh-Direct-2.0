
import React, { Component } from "react";
import "./index.css";

class Cart extends Component {
  render() {
    const {
      cart = [],
      onUpdateQuantity,
      onPlaceOrder,
      loading,
      onNavigate,
      renderProductImage
    } = this.props;

    const total = cart.reduce(
      (sum, item) =>
        sum + Number(item.price) * item.cartQuantity,
      0
    );

    return (
      <main className="cart-page">
        <div className="cart-container">
          <div className="cart-heading">
            <span>YOUR SHOPPING BAG</span>
            <h1>Shopping Cart</h1>
            <p>Fresh products, straight from the farm.</p>
          </div>

          {cart.length === 0 ? (
            <div className="cart-empty">
              <span>🛒</span>
              <h2>Your cart is empty</h2>
              <p>Discover fresh products from our local farmers.</p>
              <button onClick={() => onNavigate("products")}>
                Explore Products →
              </button>
            </div>
          ) : (
            <div className="cart-layout">
              <section className="cart-items">
                <div className="cart-items-heading">
                  <h2>Your Items ({cart.length})</h2>
                  <span>Price</span>
                </div>

                {cart.map((item) => (
                  <article className="cart-item-card" key={item._id}>
                    <div className="cart-item-image">
                      {renderProductImage
                        ? renderProductImage(item)
                        : <span>🥬</span>}
                    </div>

                    <div className="cart-item-info">
                      <span className="cart-item-category">
                        {item.category || "Farm Fresh"}
                      </span>
                      <h3>{item.name}</h3>
                      <p>₹{item.price} / unit</p>

                      <div className="cart-quantity">
                        <button
                          onClick={() =>
                            onUpdateQuantity(item._id, -1)
                          }
                        >
                          −
                        </button>
                        <span>{item.cartQuantity}</span>
                        <button
                          onClick={() =>
                            onUpdateQuantity(item._id, 1)
                          }
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="cart-item-subtotal">
                      <strong>
                        ₹{(
                          Number(item.price) * item.cartQuantity
                        ).toFixed(2)}
                      </strong>
                      <button
                        className="cart-remove-btn"
                        onClick={() =>
                          onUpdateQuantity(
                            item._id,
                            -item.cartQuantity
                          )
                        }
                      >
                        Remove
                      </button>
                    </div>
                  </article>
                ))}

                <button
                  className="cart-continue-btn"
                  onClick={() => onNavigate("products")}
                >
                  ← Continue Shopping
                </button>
              </section>

              <aside className="cart-summary">
                <h2>Order Summary</h2>

                <div className="cart-summary-row">
                  <span>Total Items</span>
                  <span>
                    {cart.reduce(
                      (sum, item) => sum + item.cartQuantity,
                      0
                    )}
                  </span>
                </div>

                <div className="cart-summary-row">
                  <span>Subtotal</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>

                <div className="cart-summary-row">
                  <span>Delivery</span>
                  <span>Calculated at checkout</span>
                </div>

                <div className="cart-summary-total">
                  <span>Total</span>
                  <strong>₹{total.toFixed(2)}</strong>
                </div>

                <button
                  className="cart-checkout-btn"
                  onClick={onPlaceOrder}
                  disabled={loading}
                >
                  {loading ? "Processing..." : "Place Order →"}
                </button>

                <p className="cart-secure-note">
                  🌱 Thank you for supporting local farmers.
                </p>
              </aside>
            </div>
          )}
        </div>
      </main>
    );
  }
}

export default Cart;
