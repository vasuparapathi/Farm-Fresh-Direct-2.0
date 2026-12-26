
import React, { Component } from "react";
import "./index.css";

class Header extends Component {
  constructor(props) {
    super(props);

    this.state = {
      menuOpen: false
    };
  }

  navigate = (page) => {
    this.setState({ menuOpen: false });
    this.props.onNavigate(page);
  };

  render() {
    const { user, cartCount = 0, onLogout, currentPage } = this.props;
    const { menuOpen } = this.state;

    return (
      <header className="site-header">
        <div className="header-inner">

          <button
            className="header-brand"
            onClick={() => this.navigate("home")}
          >
            <span className="brand-icon">🌱</span>
            <span className="brand-text">
              <strong>Farm Fresh</strong>
              <small>DIRECT FROM FARM</small>
            </span>
          </button>

          <button
            className="mobile-menu-btn"
            onClick={() => this.setState({ menuOpen: !menuOpen })}
            aria-label="Toggle navigation"
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          <nav className={`header-nav ${menuOpen ? "nav-open" : ""}`}>
            <button
              className={currentPage === "home" ? "nav-active" : ""}
              onClick={() => this.navigate("home")}
            >
              Home
            </button>

            <button
              className={currentPage === "products" ? "nav-active" : ""}
              onClick={() => this.navigate("products")}
            >
              Products
            </button>

            {user && user.role === "customer" && (
              <button
                className={`header-cart ${currentPage === "cart" ? "nav-active" : ""}`}
                onClick={() => this.navigate("cart")}
              >
                Cart <span>{cartCount}</span>
              </button>
            )}

            {user && (
              <>
                <button
                  className={currentPage === "dashboard" ? "nav-active" : ""}
                  onClick={() => this.navigate("dashboard")}
                >
                  Dashboard
                </button>

                <button
                  className={currentPage === "orders" ? "nav-active" : ""}
                  onClick={() => this.navigate("orders")}
                >
                  Orders
                </button>

                <button className="header-login" onClick={onLogout}>
                  Logout
                </button>
              </>
            )}

            {!user && (
              <>
                <button
                  className={currentPage === "login" ? "nav-active" : ""}
                  onClick={() => this.navigate("login")}
                >
                  Login
                </button>

                <button
                  className="header-register"
                  onClick={() => this.navigate("register")}
                >
                  Get Started
                </button>
              </>
            )}
          </nav>
        </div>
      </header>
    );
  }
}

export default Header;
