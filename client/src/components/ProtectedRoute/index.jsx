
import React from "react";
import { Navigate } from "react-router-dom";

class ProtectedRoute extends React.Component {
  render() {
    const { user, allowedRoles, children } = this.props;

    // Check whether the user is logged in.
    if (!user) {
      return <Navigate to="/login" replace />;
    }

    // Check whether the user's role is allowed.
    if (
      allowedRoles &&
      allowedRoles.length > 0 &&
      !allowedRoles.includes(user.role)
    ) {
      return <Navigate to="/" replace />;
    }

    return children;
  }
}

export default ProtectedRoute;
