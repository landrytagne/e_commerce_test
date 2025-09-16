import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

const Layout = () => {
  return (
    <div className="w-full h-screen app-cotainer">
      <Navbar />
      <main className="w-full h-screen main-content">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
