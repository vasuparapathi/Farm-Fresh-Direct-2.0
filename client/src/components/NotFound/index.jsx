
import React from "react";
import "./index.css";

class NotFound extends React.Component {
  render() {
    const { onNavigate } = this.props;

    return (
      <div className="not-found-page">
        <div className="not-found-content">
          <div className="not-found-icon">🌱</div>

          <h1>404</h1>

          <h2>Oops! Page not found.</h2>

          <p>
            Looks like this page wandered away from our farm.
            Let's get you back to fresh and healthy shopping.
          </p>

          <button onClick={() => onNavigate("home")}>
            ← Back to Home
          </button>

          <span className="not-found-decoration">
            Growing fresh experiences, one visit at a time.
          </span>
        </div>
      </div>
    );
  }
}

export default NotFound;
