
import React, { Component } from "react";
import "./App.css";

import Header from "./components/Header/index.jsx";
import Home from "./components/Home/index.jsx";
import Products from "./components/Products/index.jsx";
import ProductDetails from "./components/ProductDetails/index.jsx";
import Cart from "./components/Cart/index.jsx";
import Login from "./components/Login/index.jsx";
import Register from "./components/Register/index.jsx";
import FarmerDashboard from "./components/FarmerDashboard/index.jsx";
import AddProduct from "./components/AddProduct/index.jsx";
import AdminDashboard from "./components/AdminDashboard/index.jsx";
import Orders from "./components/Orders/index.jsx";
import NotFound from "./components/NotFound/index.jsx";

const API = "https://farm-fresh-direct-api-vasu-2.onrender.com/api";
const SERVER_URL = "https://farm-fresh-direct-api-vasu-2.onrender.com";

class App extends Component {
  constructor(props) {
    super(props);

    let savedUser = null;

    try {
      savedUser = JSON.parse(localStorage.getItem("user")) || null;
    } catch (error) {
      savedUser = null;
    }

    this.state = {
      page: "home",
      user: savedUser,
      token: localStorage.getItem("token") || "",
      products: [],
      cart: [],
      orders: [],
      selectedProduct: null,
      loading: false,
      message: ""
    };
  }

  componentDidMount() {
    this.loadProducts();
  }

  componentWillUnmount() {
    if (this.imagePreview) {
      URL.revokeObjectURL(this.imagePreview);
    }
  }

  // ---------------- PRODUCTS ----------------

  loadProducts = async () => {
    try {
      const response = await fetch(`${API}/products`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load products");
      }

      this.setState({
        products: Array.isArray(data) ? data : []
      });
    } catch (error) {
      console.error("Product loading error:", error);
    }
  };

  // ---------------- NAVIGATION ----------------

  showPage = (page, product = null) => {
    this.setState({
      page,
      selectedProduct: product,
      message: ""
    });

    if (
      ["home", "products", "dashboard", "admin"].includes(page)
    ) {
      this.loadProducts();
    }

    if (page === "orders") {
      this.loadOrders();
    }
  };

  viewProduct = (product) => {
    this.showPage("product-details", product);
  };

  // ---------------- AUTHENTICATION ----------------

  handleAuth = async (payload, type) => {
    const endpoint =
      type === "register" ? "/auth/register" : "/auth/login";

    this.setState({
      loading: true,
      message: ""
    });

    try {
      const response = await fetch(`${API}${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Authentication failed");
      }

      if (!data.token || !data.user) {
        throw new Error("Invalid server response.");
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      this.setState({
        user: data.user,
        token: data.token,
        page: "home",
        message: ""
      });

      await this.loadProducts();
    } catch (error) {
      this.setState({
        message: error.message
      });
    } finally {
      this.setState({
        loading: false
      });
    }
  };

  handleLogin = (payload) => {
    this.handleAuth(payload, "login");
  };

  handleRegister = (payload) => {
    this.handleAuth(payload, "register");
  };

  logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    this.setState({
      user: null,
      token: "",
      cart: [],
      orders: [],
      selectedProduct: null,
      page: "home",
      message: ""
    });
  };

  // ---------------- IMAGES ----------------

  getImageUrl = (imageUrl) => {
    if (!imageUrl) return "";

    if (
      imageUrl.startsWith("http://") ||
      imageUrl.startsWith("https://")
    ) {
      return imageUrl;
    }

    return `${SERVER_URL}${imageUrl}`;
  };

  renderProductImage = (product) => {
    if (!product || !product.imageUrl) {
      return (
        <div className="product-image-placeholder">
          🌿
        </div>
      );
    }

    return (
      <div className="product-image">
        <img
          src={this.getImageUrl(product.imageUrl)}
          alt={product.name || "Farm product"}
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
        />
      </div>
    );
  };

  getFarmerId = (farmer) => {
    if (!farmer) return "";

    if (typeof farmer === "object") {
      return String(farmer._id || farmer.id || "");
    }

    return String(farmer);
  };

  // ---------------- CART ----------------

  addToCart = (product) => {
    const { user } = this.state;

    if (!user) {
      this.setState({
        message: "Please login to add products to your cart.",
        page: "login"
      });
      return;
    }

    if (user.role !== "customer") {
      this.setState({
        message: "Only customers can purchase products."
      });
      return;
    }

    this.setState((prevState) => {
      const existing = prevState.cart.find(
        (item) => item._id === product._id
      );

      const currentQuantity = existing
        ? existing.cartQuantity
        : 0;

      if (currentQuantity >= Number(product.quantity || 0)) {
        return {
          message: "No more stock is available."
        };
      }

      if (existing) {
        return {
          cart: prevState.cart.map((item) =>
            item._id === product._id
              ? {
                  ...item,
                  cartQuantity: item.cartQuantity + 1
                }
              : item
          ),
          message: "Cart updated successfully."
        };
      }

      return {
        cart: [
          ...prevState.cart,
          {
            ...product,
            cartQuantity: 1
          }
        ],
        message: "Product added to cart."
      };
    });
  };

  updateCartQuantity = (productId, change) => {
    this.setState((prevState) => ({
      cart: prevState.cart
        .map((item) => {
          if (item._id !== productId) return item;

          const nextQuantity = item.cartQuantity + change;

          return {
            ...item,
            cartQuantity: Math.min(
              nextQuantity,
              Number(item.quantity || nextQuantity)
            )
          };
        })
        .filter((item) => item.cartQuantity > 0)
    }));
  };

  // ---------------- ADD PRODUCT ----------------

  addProduct = async (formData) => {
    const { token } = this.state;

    this.setState({
      loading: true,
      message: ""
    });

    try {
      const response = await fetch(`${API}/products`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`
        },
        body: formData
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to add product");
      }

      this.setState({
        page: "dashboard",
        message: "Product added successfully!"
      });

      await this.loadProducts();
    } catch (error) {
      this.setState({
        message: error.message
      });
    } finally {
      this.setState({
        loading: false
      });
    }
  };

  // ---------------- DELETE PRODUCT ----------------

  deleteProduct = async (productId) => {
    const { token } = this.state;

    try {
      const response = await fetch(
        `${API}/products/${productId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete product");
      }

      this.setState({
        message: "Product deleted successfully."
      });

      await this.loadProducts();
    } catch (error) {
      this.setState({
        message: error.message
      });
    }
  };

  // ---------------- ORDERS ----------------

  placeOrder = async () => {
    const { cart, token } = this.state;

    if (!cart.length) {
      this.setState({
        message: "Your cart is empty."
      });
      return;
    }

    const items = cart.map((item) => ({
      product: item._id,
      quantity: item.cartQuantity
    }));

    this.setState({
      loading: true,
      message: ""
    });

    try {
      const response = await fetch(`${API}/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ items })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to place order");
      }

      this.setState({
        cart: [],
        page: "orders",
        message: "Your order was placed successfully!"
      });

      await this.loadProducts();
      await this.loadOrders();
    } catch (error) {
      this.setState({
        message: error.message
      });
    } finally {
      this.setState({
        loading: false
      });
    }
  };

  loadOrders = async () => {
    const { token, user } = this.state;

    if (!user || !token) return;

    try {
      const endpoint =
        user.role === "admin"
          ? "/orders"
          : "/orders/my-orders";

      const response = await fetch(`${API}${endpoint}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load orders");
      }

      this.setState({
        orders: Array.isArray(data)
          ? data
          : data.orders || []
      });
    } catch (error) {
      console.error("Order loading error:", error);
    }
  };

  // ---------------- DASHBOARD ----------------

  renderDashboard() {
    const { user, products, orders } = this.state;

    if (!user) {
      return (
        <Login
          onLogin={this.handleLogin}
          loading={this.state.loading}
          message={this.state.message}
          onNavigate={this.showPage}
        />
      );
    }

    if (user.role === "farmer") {
      return (
        <FarmerDashboard
          user={user}
          products={products}
          orders={orders}
          onNavigate={this.showPage}
          onDeleteProduct={this.deleteProduct}
          renderProductImage={this.renderProductImage}
        />
      );
    }

    if (user.role === "admin") {
      return (
        <AdminDashboard
          user={user}
          products={products}
          orders={orders}
          onNavigate={this.showPage}
        />
      );
    }

    return (
      <div className="customer-dashboard">
        <h1>Welcome, {user.name}!</h1>
        <p>Discover fresh products directly from local farmers.</p>

        <button onClick={() => this.showPage("products")}>
          Explore Products
        </button>

        <button onClick={() => this.showPage("orders")}>
          My Orders
        </button>
      </div>
    );
  }

  // ---------------- PAGE RENDERING ----------------

  renderPage() {
    const {
      page,
      user,
      products,
      cart,
      orders,
      selectedProduct,
      loading,
      message
    } = this.state;

    switch (page) {
      case "home":
        return (
          <Home
            products={products}
            user={user}
            onNavigate={this.showPage}
            onAddToCart={this.addToCart}
            renderProductImage={this.renderProductImage}
          />
        );

      case "products":
        return (
          <Products
            products={products}
            user={user}
            onAddToCart={this.addToCart}
            onNavigate={this.showPage}
            renderProductImage={this.renderProductImage}
          />
        );

      case "product-details":
        return selectedProduct ? (
          <ProductDetails
            product={selectedProduct}
            user={user}
            onAddToCart={this.addToCart}
            onBack={() => this.showPage("products")}
            onNavigate={this.showPage}
            renderProductImage={this.renderProductImage}
          />
        ) : (
          <NotFound onNavigate={this.showPage} />
        );

      case "cart":
        return (
          <Cart
            cart={cart}
            onUpdateQuantity={this.updateCartQuantity}
            onPlaceOrder={this.placeOrder}
            loading={loading}
            onNavigate={this.showPage}
            renderProductImage={this.renderProductImage}
          />
        );

      case "login":
        return (
          <Login
            onLogin={this.handleLogin}
            loading={loading}
            message={message}
            onNavigate={this.showPage}
          />
        );

      case "register":
        return (
          <Register
            onRegister={this.handleRegister}
            onMessage={(text) => this.setState({ message: text })}
            loading={loading}
            message={message}
            onNavigate={this.showPage}
          />
        );

      case "dashboard":
        return this.renderDashboard();

      case "add-product":
        if (!user || user.role !== "farmer") {
          return <NotFound onNavigate={this.showPage} />;
        }

        return (
          <AddProduct
            onAddProduct={this.addProduct}
            onNavigate={this.showPage}
            loading={loading}
          />
        );

      case "orders":
        return (
          <Orders
            orders={orders}
            onNavigate={this.showPage}
          />
        );

      case "admin":
        if (!user || user.role !== "admin") {
          return <NotFound onNavigate={this.showPage} />;
        }

        return (
          <AdminDashboard
            user={user}
            products={products}
            orders={orders}
            onNavigate={this.showPage}
          />
        );

      default:
        return <NotFound onNavigate={this.showPage} />;
    }
  }

  // ---------------- MAIN RENDER ----------------

  render() {
    const { user, cart, page, message } = this.state;

    const cartCount = cart.reduce(
      (total, item) => total + item.cartQuantity,
      0
    );

    return (
      <div className="app">
        <Header
          user={user}
          cartCount={cartCount}
          onNavigate={this.showPage}
          onLogout={this.logout}
          currentPage={page}
        />

        {message && (
          <div className="app-message" role="status">
            <span>{message}</span>

            <button
              onClick={() => this.setState({ message: "" })}
              aria-label="Dismiss message"
            >
              ×
            </button>
          </div>
        )}

        {this.renderPage()}

        <footer className="app-footer">
          <div className="footer-brand">
            🌱 Farm Fresh Direct
          </div>

          <p>
            Connecting farms to homes with fresh, quality produce.
          </p>

          <small>
            © 2026 Farm Fresh Direct. All rights reserved.
          </small>
        </footer>
      </div>
    );
  }
}

export default App;
