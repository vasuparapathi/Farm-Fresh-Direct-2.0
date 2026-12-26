
import React, { Component } from "react";
import "./index.css";

class Register extends Component {
  constructor(props) {
    super(props);

    this.state = {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      role: "customer",
      showPassword: false,
      showConfirmPassword: false
    };
  }

  handleChange = (event) => {
    this.setState({
      [event.target.name]: event.target.value
    });
  };

  handleSubmit = (event) => {
    event.preventDefault();

    const { name, email, password, confirmPassword, role } =
      this.state;

    if (password !== confirmPassword) {
      this.props.onMessage("Passwords do not match.");
      return;
    }

    if (password.length < 6) {
      this.props.onMessage("Password must contain at least 6 characters.");
      return;
    }

    if (this.props.onRegister) {
      this.props.onRegister({
        name: name.trim(),
        email: email.trim(),
        password,
        role
      });
    }
  };

  render() {
    const {
      loading = false,
      message = "",
      onNavigate
    } = this.props;

    const {
      name,
      email,
      password,
      confirmPassword,
      role,
      showPassword,
      showConfirmPassword
    } = this.state;

    return (
      <main className="register-page">
        <div className="register-container">
          <div className="register-visual">
            <div>
              <span>🌱 FARM FRESH DIRECT</span>
              <h1>Grow together. Eat fresh. Live better.</h1>
              <p>
                Join our farming community and experience
                a better connection between farms and homes.
              </p>

              <div className="register-highlights">
                <p>✓ Connect directly with farmers</p>
                <p>✓ Discover fresh farm products</p>
                <p>✓ Support local agriculture</p>
              </div>
            </div>
          </div>

          <div className="register-form-section">
            <div className="register-card">
              <span className="register-eyebrow">
                CREATE YOUR ACCOUNT
              </span>

              <h2>Join our community</h2>

              <p className="register-subtitle">
                Fill in your details to get started.
              </p>

              <form onSubmit={this.handleSubmit}>
                <label htmlFor="register-name">Full Name</label>

                <input
                  id="register-name"
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={this.handleChange}
                  autoComplete="name"
                  required
                />

                <label htmlFor="register-email">Email Address</label>

                <input
                  id="register-email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={this.handleChange}
                  autoComplete="email"
                  required
                />

                <label htmlFor="register-role">Account Type</label>

                <select
                  id="register-role"
                  name="role"
                  value={role}
                  onChange={this.handleChange}
                >
                  <option value="customer">Customer</option>
                  <option value="farmer">Farmer</option>
                </select>

                <label htmlFor="register-password">Password</label>

                <div className="register-password-wrapper">
                  <input
                    id="register-password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Create a password"
                    value={password}
                    onChange={this.handleChange}
                    autoComplete="new-password"
                    required
                  />

                  <button
                    type="button"
                    onClick={() =>
                      this.setState({
                        showPassword: !showPassword
                      })
                    }
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>

                <label htmlFor="register-confirm">
                  Confirm Password
                </label>

                <div className="register-password-wrapper">
                  <input
                    id="register-confirm"
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    placeholder="Confirm your password"
                    value={confirmPassword}
                    onChange={this.handleChange}
                    autoComplete="new-password"
                    required
                  />

                  <button
                    type="button"
                    onClick={() =>
                      this.setState({
                        showConfirmPassword: !showConfirmPassword
                      })
                    }
                  >
                    {showConfirmPassword ? "Hide" : "Show"}
                  </button>
                </div>

                {message && (
                  <div className="register-message">
                    {message}
                  </div>
                )}

                <button
                  type="submit"
                  className="register-submit-btn"
                  disabled={loading}
                >
                  {loading ? "Creating Account..." : "Create Account →"}
                </button>
              </form>

              <p className="register-login-text">
                Already have an account?
                <button
                  type="button"
                  onClick={() => onNavigate("login")}
                >
                  Sign In
                </button>
              </p>

              <button
                className="register-home-link"
                onClick={() => onNavigate("home")}
              >
                ← Back to Home
              </button>
            </div>
          </div>
        </div>
      </main>
    );
  }
}

export default Register;
