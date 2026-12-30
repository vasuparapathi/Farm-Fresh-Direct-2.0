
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
        <main className="product-details-empty">
          <h2>Product not found</h2>
          <button onClick={onBack}>Back to Products</button>
        </main>
      );
    }

    const stock = Number(product.quantity || 0);
    const farmerName =
      typeof product.farmer === "object"
        ? product.farmer?.name
        : "Local Farmer";

    return (
      <main className="product-details-page">
        <div className="product-details-container">

          <button
            className="product-details-back"
            onClick={onBack}
          >
            ← Continue shopping
          </button>

          <div className="product-details-layout">

            <section className="product-details-gallery">
              <div className="product-details-image">
                {renderProductImage
                  ? renderProductImage(product)
                  : <span className="product-image-placeholder">🥬</span>}
              </div>
              <div className="product-image-caption">
                <span>🌿</span>
                Fresh from local farms
              </div>
            </section>

            <section className="product-details-info">
              <div className="product-details-category">
                {product.category || "Farm Fresh Produce"}
              </div>

              <div className="product-details-heading">
                <h1>{product.name}</h1>
                <span className="product-fresh-badge">
                  Fresh produce
                </span>
              </div>

              <div className="product-details-price">
                ₹{product.price}
                <span> / unit</span>
              </div>

              <div className="product-details-divider" />

              <p className="product-details-description">
                {product.description ||
                  "Carefully sourced from local farms, bringing fresh agricultural produce directly to your home."}
              </p>

              <div className="product-details-stock">
                <div>
                  <span className={stock > 0 ? "in-stock-dot" : "out-stock-dot"} />
                  <strong>
                    {stock > 0 ? "Available" : "Currently unavailable"}
                  </strong>
                </div>
                <span>{stock} units available</span>
              </div>

              {product.farmer && (
                <div className="product-details-farmer">
                  <div className="farmer-avatar">👨‍🌾</div>
                  <div>
                    <small>GROWN AND SUPPLIED BY</small>
                    <strong>{farmerName}</strong>
                    <span>Local farming partner</span>
                  </div>
                </div>
              )}

              {user && user.role === "customer" && (
                <button
                  className="product-details-add-btn"
                  onClick={() => onAddToCart(product)}
                  disabled={stock <= 0}
                >
                  {stock <= 0 ? "Out of Stock" : "Add to Cart  →"}
                </button>
              )}

              {!user && (
                <button
                  className="product-details-add-btn"
                  onClick={() => this.props.onNavigate("login")}
                >
                  Login to Purchase →
                </button>
              )}

              <div className="product-details-benefits">
                <div>✓ Direct farmer sourcing</div>
                <div>✓ Fresh agricultural produce</div>
                <div>✓ Supporting local communities</div>
              </div>

            </section>
          </div>
        </div>
      </main>
    );
  }
}

export default ProductDetails;
