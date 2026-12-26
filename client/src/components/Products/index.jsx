
import React, { Component } from "react";
import "./index.css";

class Products extends Component {
  constructor(props) {
    super(props);

    this.state = {
      search: "",
      category: "All"
    };
  }

  render() {
    const {
      products = [],
      user,
      onAddToCart,
      onNavigate,
      renderProductImage
    } = this.props;

    const { search, category } = this.state;

    const categories = [
      "All",
      "Vegetables",
      "Fruits",
      "Grains",
      "Dairy",
      "Other"
    ];

    const filteredProducts = products.filter((product) => {
      const matchesSearch = (product.name || "")
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || product.category === category;

      return matchesSearch && matchesCategory;
    });

    return (
      <main className="products-page">
        <section className="products-hero">
          <span>FRESH FROM LOCAL FARMS</span>
          <h1>Discover Fresh Products</h1>
          <p>
            Shop quality farm produce directly from local farmers.
          </p>
        </section>

        <section className="products-content">
          <div className="products-heading">
            <div>
              <h2>Our Products</h2>
              <p>Explore what's fresh today.</p>
            </div>

            <span>{filteredProducts.length} Products</span>
          </div>

          <div className="products-filters">
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(event) =>
                this.setState({ search: event.target.value })
              }
            />

            <select
              value={category}
              onChange={(event) =>
                this.setState({ category: event.target.value })
              }
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="products-empty">
              <span>🌱</span>
              <h3>No products found</h3>
              <p>Try another search or category.</p>
            </div>
          ) : (
            <div className="products-grid">
              {filteredProducts.map((product) => (
                <article className="products-card" key={product._id}>
                  <div className="products-card-image">
                    {renderProductImage
                      ? renderProductImage(product)
                      : <span>🥬</span>}
                  </div>

                  <div className="products-card-info">
                    <span className="products-category">
                      {product.category || "Farm Fresh"}
                    </span>

                    <h3>{product.name}</h3>

                    <p className="products-description">
                      {product.description || "Fresh from local farms."}
                    </p>

                    <div className="products-price-row">
                      <strong>₹{product.price}</strong>
                      <span>Available: {product.quantity}</span>
                    </div>

                    {product.farmer && (
                      <p className="products-farmer">
                        Farmer:{" "}
                        {typeof product.farmer === "object"
                          ? product.farmer.name
                          : "Farm Fresh"}
                      </p>
                    )}

                    {user && user.role === "customer" && (
                      <button
                        className="products-add-btn"
                        onClick={() => onAddToCart(product)}
                        disabled={Number(product.quantity) <= 0}
                      >
                        {Number(product.quantity) <= 0
                          ? "Out of Stock"
                          : "Add to Cart +"}
                      </button>
                    )}

                    {!user && (
                      <button
                        className="products-add-btn"
                        onClick={() => onNavigate("login")}
                      >
                        Login to Buy
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    );
  }
}

export default Products;
