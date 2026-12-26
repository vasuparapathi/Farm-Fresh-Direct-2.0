
import React, { Component } from "react";
import "./index.css";

class ProductItem extends Component {
  render() {
    const {
      product,
      user,
      onAddToCart,
      onDelete,
      onViewDetails,
      renderProductImage
    } = this.props;

    if (!product) return null;

    const stock = Number(product.quantity || 0);

    return (
      <article className="product-item-card">
        <div className="product-item-image">
          {renderProductImage
            ? renderProductImage(product)
            : <span>🥬</span>}

          <span className="product-item-badge">
            {stock > 0 ? "Farm Fresh" : "Sold Out"}
          </span>
        </div>

        <div className="product-item-content">
          <span className="product-item-category">
            {product.category || "Farm Fresh"}
          </span>

          <h3>{product.name}</h3>

          <p className="product-item-description">
            {product.description || "Fresh produce from local farms."}
          </p>

          <div className="product-item-price-row">
            <strong>₹{product.price}</strong>
            <span>{stock} available</span>
          </div>

          {product.farmer && (
            <p className="product-item-farmer">
              <span>👨‍🌾</span>
              Farmer:{" "}
              {typeof product.farmer === "object"
                ? product.farmer.name
                : "Farm Fresh"}
            </p>
          )}

          <div className="product-item-actions">
            {onViewDetails && (
              <button
                className="product-item-details-btn"
                onClick={() => onViewDetails(product)}
              >
                View Details
              </button>
            )}

            {user && user.role === "customer" && (
              <button
                className="product-item-add-btn"
                onClick={() => onAddToCart(product)}
                disabled={stock <= 0}
              >
                {stock <= 0 ? "Out of Stock" : "Add to Cart +"}
              </button>
            )}

            {user && user.role === "farmer" && onDelete && (
              <button
                className="product-item-delete-btn"
                onClick={() => onDelete(product._id)}
              >
                Delete Product
              </button>
            )}
          </div>
        </div>
      </article>
    );
  }
}

export default ProductItem;
