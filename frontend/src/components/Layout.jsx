import React from "react";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div
      className="
        min-h-screen
        bg-[url('https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1600&q=80')]
        bg-cover
        bg-center
        bg-fixed
        relative
      "
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-slate-900/70 backdrop-blur-[2px]" />

      {/* Page Content */}
      <div className="relative z-10 min-h-screen">
        <Outlet />
      </div>
    </div>
  );
};

export default Layout;