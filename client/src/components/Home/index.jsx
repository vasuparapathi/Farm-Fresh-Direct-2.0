
import React, { Component } from "react";
import "./index.css";

class Home extends Component {
  render() {
    const {
      products = [],
      onNavigate,
      renderProductImage,
      user,
      onAddToCart
    } = this.props;

    const categories = [
      {
        name: "Vegetables",
        icon: "🥬",
        description: "Fresh greens and vegetables"
      },
      {
        name: "Fruits",
        icon: "🍎",
        description: "Naturally sweet fresh fruits"
      },
      {
        name: "Grains",
        icon: "🌾",
        description: "Quality grains from local farms"
      },
      {
        name: "Dairy",
        icon: "🥛",
        description: "Fresh dairy essentials"
      }
    ];

    const featuredProducts = products.slice(0, 4);

    return (
      <main className="home-page">

        {/* HERO SECTION */}
        <section className="home-hero">
          <div className="home-hero-content">
            <span className="home-eyebrow">
              🌱 FRESHNESS YOU CAN TRUST
            </span>

            <h1>
              From Our Farms
              <br />
              <span>To Your Family.</span>
            </h1>

            <p>
              Discover fresh, quality produce directly from
              local farmers. Eat better, support farming
              communities, and enjoy freshness delivered
              to your doorstep.
            </p>

            <div className="home-hero-actions">
              <button
                className="home-primary-btn"
                onClick={() => onNavigate("products")}
              >
                Explore Products →
              </button>

              <button
                className="home-secondary-btn"
                onClick={() => onNavigate("register")}
              >
                Become a Farmer
              </button>
            </div>

            <div className="home-trust-points">
              <span>✓ Farm fresh produce</span>
              <span>✓ Direct from farmers</span>
              <span>✓ Quality you deserve</span>
            </div>
          </div>

          <div className="home-hero-visual">
            <div className="home-hero-image">
              <img
                src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1100"
                alt="Green agricultural farm"
              />
            </div>

            <div className="home-floating-card">
              <span className="home-floating-icon">🌿</span>
              <div>
                <strong>Grown with care</strong>
                <small>Fresh from local farms</small>
              </div>
            </div>
          </div>
        </section>

        {/* CATEGORIES */}
        <section className="home-categories">
          <div className="home-section-heading">
            <div>
              <span className="home-section-label">
                EXPLORE OUR SELECTION
              </span>

              <h2>Shop by category</h2>

              <p>Everything fresh, all in one place.</p>
            </div>

            <button
              className="home-text-link"
              onClick={() => onNavigate("products")}
            >
              View all products →
            </button>
          </div>

          <div className="home-category-grid">
            {categories.map((category) => (
              <button
                className="home-category-card"
                key={category.name}
                onClick={() => onNavigate("products")}
              >
                <span className="home-category-icon">
                  {category.icon}
                </span>

                <strong>{category.name}</strong>

                <small>{category.description}</small>

                <span className="home-category-arrow">↗</span>
              </button>
            ))}
          </div>
        </section>

        {/* FEATURED PRODUCTS */}
        <section className="home-featured">
          <div className="home-section-heading">
            <div>
              <span className="home-section-label">
                HANDPICKED FOR YOU
              </span>

              <h2>Fresh from our farms</h2>

              <p>
                Explore products available from our farming
                community.
              </p>
            </div>

            <button
              className="home-text-link"
              onClick={() => onNavigate("products")}
            >
              See all products →
            </button>
          </div>

          {featuredProducts.length === 0 ? (
            <div className="home-empty-products">
              <span>🌱</span>
              <h3>Fresh products are coming soon</h3>
              <p>
                Check back soon to explore products from our farmers.
              </p>
            </div>
          ) : (
            <div className="home-product-grid">
              {featuredProducts.map((product) => (
                <article
                  className="home-product-card"
                  key={product._id}
                >
                  <div className="home-product-image">
                    {renderProductImage
                      ? renderProductImage(product)
                      : <span>🥬</span>}
                  </div>

                  <div className="home-product-info">
                    <span className="home-product-category">
                      {product.category || "Farm fresh"}
                    </span>

                    <h3>{product.name}</h3>

                    <div className="home-product-bottom">
                      <strong>₹{product.price}</strong>
                      <span> / unit</span>
                    </div>

                    {user?.role === "customer" && (
                      <button
                        className="home-add-btn"
                        onClick={() => onAddToCart(product)}
                      >
                        Add to Cart +
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* BENEFITS */}
        <section className="home-benefits">
          <div className="home-benefits-intro">
            <span className="home-section-label">
              WHY FARM FRESH DIRECT?
            </span>

            <h2>Good food starts with good farms.</h2>

            <p>
              We bring farmers and customers closer through
              a simple, transparent marketplace.
            </p>
          </div>

          <div className="home-benefit-grid">
            <div className="home-benefit-card">
              <span>🌱</span>
              <h3>Fresh produce</h3>
              <p>
                Discover agricultural products sourced directly
                from farms.
              </p>
            </div>

            <div className="home-benefit-card">
              <span>🤝</span>
              <h3>Support farmers</h3>
              <p>
                Help local farmers connect with customers and
                grow their business.
              </p>
            </div>

            <div className="home-benefit-card">
              <span>🥗</span>
              <h3>Better choices</h3>
              <p>
                Find everyday farm products in one convenient
                marketplace.
              </p>
            </div>
          </div>
        </section>

        {/* FARMER BANNER */}
        <section className="home-farmer-banner">
          <div>
            <span>GROW YOUR BUSINESS WITH US</span>

            <h2>Are you a farmer?</h2>

            <p>
              Bring your products online and connect with
              customers looking for fresh farm produce.
            </p>
          </div>

          <button onClick={() => onNavigate("register")}>
            Join as a Farmer →
          </button>
        </section>

      </main>
    );
  }
}

export default Home;
