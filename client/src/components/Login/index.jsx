
import React, { Component } from "react";
import "./index.css";

class Login extends Component {
  constructor(props) {
    super(props);

    this.state = {
      email: "",
      password: "",
      showPassword: false
    };
  }

  handleChange = (event) => {
    this.setState({
      [event.target.name]: event.target.value
    });
  };

  handleSubmit = (event) => {
    event.preventDefault();

    const { email, password } = this.state;

    if (!email.trim() || !password.trim()) {
      return;
    }

    if (this.props.onLogin) {
      this.props.onLogin({
        email: email.trim(),
        password
      });
    }
  };

  render() {
    const {
      loading = false,
      message = "",
      onNavigate
    } = this.props;

    const { email, password, showPassword } = this.state;

    return (
      <main className="login-page">
        <div className="login-container">
          <div className="login-visual">
            <div className="login-visual-content">
              <span>🌱 FARM FRESH DIRECT</span>
              <h1>Freshness begins with a connection.</h1>
              <p>
                Welcome back! Connect with local farmers and
                discover fresh products for your family.
              </p>
              <div className="login-visual-decoration">
                🌿 🥬 🍎
              </div>
            </div>
          </div>

          <div className="login-form-section">
            <div className="login-card">
              <span className="login-eyebrow">WELCOME BACK</span>

              <h2>Sign in to your account</h2>

              <p className="login-subtitle">
                Enter your details to continue.
              </p>

              <form onSubmit={this.handleSubmit}>
                <label htmlFor="login-email">
                  Email Address
                </label>

                <input
                  id="login-email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={this.handleChange}
                  autoComplete="email"
                  required
                />

                <label htmlFor="login-password">
                  Password
                </label>

                <div className="login-password-wrapper">
                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={this.handleChange}
                    autoComplete="current-password"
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

                {message && (
                  <div className="login-error">
                    {message}
                  </div>
                )}

                <button
                  type="submit"
                  className="login-submit-btn"
                  disabled={loading}
                >
                  {loading ? "Signing in..." : "Sign In →"}
                </button>
              </form>

              <p className="login-register-text">
                Don't have an account?
                <button
                  type="button"
                  onClick={() => onNavigate("register")}
                >
                  Create Account
                </button>
              </p>

              <button
                className="login-home-link"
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

export default Login;
