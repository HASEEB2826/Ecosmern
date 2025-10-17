import React from "react";
import { assets } from "../assets/admin_assets/assets";

export const Navbar = ({ setToken }) => {
  return (
    <div className="flex justify-between items-center px-[5vw] py-6">
      <img src={assets.logo} className="w-[max(10%,80px)]" alt="" />
      <button
        onClick={() => setToken("")}
        className="bg-slate-700 px-10 sm:px-12 hover:bg-slate-500 hover:translate-x-4 transition-all py-2 rounded-full text-white shadow-md"
      >
        Logout
      </button>
    </div>
  );
};
