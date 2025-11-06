import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../lib/hooks";

const ProtectedRoute = ({ Component }: { Component: React.ComponentType }) => {
const { user } = useAuth();

  if (!user) return <Navigate to="/login" replace />;
  return <Component />;
};

export default ProtectedRoute;
