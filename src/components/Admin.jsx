import React from "react";
import { Navigate, Outlet } from "react-router-dom";
const Admin = () => {
  const isAdmin = true; //logika helyett
  return isAdmin ? (
    <div>
      <h2>Admin Panel</h2>
      <Outlet />
    </div>
  ) : (
    <Navigate to="/" />
  );
};

export default Admin;
