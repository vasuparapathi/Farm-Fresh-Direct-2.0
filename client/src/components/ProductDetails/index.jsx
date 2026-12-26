
import React, { Component } from "react";
import "./index.css";

class ProductDetails extends Component {
  render() {
    const {
      product,
      user,
      onAddToCart,
      onBack,
      renderProductImage
    } = this.props;

    if (!product) {
      return (
        <div className="product-details-empty">
          <h2>Product not found</h2>
          <button onClick={onBack}>Back to Products</button>
        </div>
      );
    }

    const stock = Number(product.quantity || 0);

    return (
      <main className="product-details-page">
        <div className="product-details-container">
          <button
            className="product-details-back"
            onClick={onBack}
          >
            ← Back to Products
          </button>

          <div className="product-details-layout">
            <div className="product-details-image">
              {renderProductImage
                ? renderProductImage(product)
                : <span>🥬</span>}
            </div>

            <div className="product-details-info">
              <span className="product-details-category">
                {product.category || "Farm Fresh"}
              </span>

              <h1>{product.name}</h1>

              <div className="product-details-price">
                ₹{product.price}
                <span> / unit</span>
              </div>

              <p className="product-details-description">
                {product.description ||
                  "Fresh agricultural produce sourced directly from local farmers."}
              </p>

              <div className="product-details-stock">
                <span className={stock > 0 ? "in-stock" : "out-stock"}>
                  {stock > 0 ? "✓ In Stock" : "Out of Stock"}
                </span>
                <span>{stock} units available</span>
              </div>

              {product.farmer && (
                <div className="product-details-farmer">
                  <span className="farmer-icon">👨‍🌾</span>
                  <div>
                    <small>PRODUCED BY</small>
                    <strong>
                      {typeof product.farmer === "object"
                        ? product.farmer.name
                        : "Local Farmer"}
                    </strong>
                  </div>
                </div>
              )}

              {user && user.role === "customer" && (
                <button
                  className="product-details-add-btn"
                  onClick={() => onAddToCart(product)}
                  disabled={stock <= 0}
                >
                  {stock <= 0 ? "Out of Stock" : "Add to Cart +"}
                </button>
              )}

              {!user && (
                <button
                  className="product-details-add-btn"
                  onClick={() => this.props.onNavigate("login")}
                >
                  Login to Purchase
                </button>
              )}

              <div className="product-details-benefits">
                <span>🌱 Fresh farm produce</span>
                <span>🤝 Direct farmer connection</span>
                <span>✓ Quality-focused marketplace</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    );
  }
}

export default ProductDetails;
