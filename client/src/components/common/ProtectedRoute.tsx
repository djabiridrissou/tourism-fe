import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

interface ProtectedRouteProps extends React.PropsWithChildren<{}> {}

const ProtectedRoute: React.FC<ProtectedRouteProps>  = () => {
  // Vérifier si le token existe dans le localStorage
  const isAuthenticated = localStorage.getItem('token') !== null;
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;