import React from "react";
import { NavLink } from "react-router-dom";
import { assets } from "../assets/admin_assets/assets";

export const Sidebar = () => {
  return (
    <div className="border-r min-h-screen w-[20%]">
      <div className="mt-10 pl-[20%] flex flex-col gap-3">
        <NavLink
          className={
            "flex items-center gap-2 border border-gray-300 rounded-md px-4 py-2 border-r-0"
          }
          to={"/add"}
        >
          <img src={assets.add_icon} className="w-4 sm:w-5" alt="" />
          <p className="hidden sm:block">Add</p>
        </NavLink>
        <NavLink
          className={
            "flex items-center gap-2 border border-gray-300 rounded-md px-4 py-2 border-r-0"
          }
          to={"/list"}
        >
          <img src={assets.order_icon} className="w-4 sm:w-5" alt="" />
          <p className="hidden sm:block">List</p>
        </NavLink>
        <NavLink
          className={
            "flex items-center gap-2 border border-gray-300 rounded-md px-4 py-2 border-r-0"
          }
          to={"/orders"}
        >
          <img src={assets.order_icon} className="w-4 sm:w-5" alt="" />
          <p className="hidden sm:block">Orders</p>
        </NavLink>
      </div>
    </div>
  );
};
