import React, { useContext, useState } from "react";
import { assets } from "../../public/assets/frontend_assets/assets";
import { Link, NavLink } from "react-router-dom";
import { Shopcontext } from "../shopContext/Shopcontext";

export const Navbar = () => {
  const [menu, setMenu] = useState(false);
  const {
    search,
    setSearch,
    Showsearch,
    setShowsearch,
    Cartcount,
    token,
    setToken,
  } = useContext(Shopcontext);

  const handelRemovetoken = async () => {
    localStorage.removeItem("token");
    setToken("");
  };

  return (
    <div className="flex items-center justify-between py-5">
      <img src={assets.logo} className="sm:w-36 w-32" alt="" />

      <ul className="sm:flex hidden gap-5 uppercase text-sm text-gray-700">
        <NavLink to={"/"} className={"flex flex-col gap-1 items-center"}>
          <p>Home</p>
          <hr className="bg-slate-700 w-8 h-[1.5px] hidden" />
        </NavLink>
        <NavLink to={"/about"} className={"flex flex-col gap-1 items-center"}>
          <p>about</p>
          <hr className="bg-slate-700 w-8 h-[1.5px] hidden" />
        </NavLink>
        <NavLink to={"/contact"} className={"flex flex-col gap-1 items-center"}>
          <p>contact</p>
          <hr className="bg-slate-700 w-8 h-[1.5px] hidden" />
        </NavLink>
        <NavLink
          to={"/collection"}
          className={"flex flex-col gap-1 items-center"}
        >
          <p>collection</p>
          <hr className="bg-slate-700 w-8 h-[1.5px] hidden" />
        </NavLink>
      </ul>

      <div className="flex items-center gap-6">
        <img
          src={assets.search_icon}
          onClick={() => setShowsearch(true)}
          className="w-4 cursor-pointer"
          alt=""
        />

        <div className="relative group">
          <Link to={"/login"}>
            <img
              src={assets.profile_icon}
              className="w-4 opacity-60 hover:opacity-100 cursor-pointer"
              alt=""
              title="Login page"
            />
          </Link>

          {token === "" ? (
            ""
          ) : (
            <div className="absolute right-0 py-4 dropdown-menu translate-y-4 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all ease-in-out delay-100">
              <div className="bg-slate-300 w-36 flex flex-col gap-2 py-2 items-center rounded-md shadow-xl border border-gray-400 text-gray-600">
                <p
                  onClick={handelRemovetoken}
                  className="hover:text-gray-800 cursor-pointer"
                >
                  Logout
                </p>
                <Link to={"/orders"}>
                  <p className="hover:text-gray-800 cursor-pointer">Orders</p>
                </Link>
                <p className="hover:text-gray-800 cursor-pointer">Home</p>
              </div>
            </div>
          )}
        </div>

        <Link className="relative" to={"/cart"}>
          <img src={assets.cart_icon} className="w-4 cursor-pointer" alt="" />
          <p className="absolute right-[-5px] bottom-[-5px] text-[10px] bg-slate-800 text-white w-4 leading-4 rounded-full aspect-square text-center hover:animate-ping">
            {Cartcount()}
          </p>
        </Link>

        <img
          src={assets.menu_icon}
          onClick={() => setMenu(true)}
          className="w-4 cursor-pointer"
          alt=""
        />

        <div
          className={`absolute right-0 top-0 bottom-0 bg-slate-200  overflow-auto ${
            menu === true ? "w-[350px]" : "w-0"
          } transition-all ease-in-out`}
        >
          <div>
            <div className="flex justify-between p-5">
              <img src={assets.logo} className="w-32" alt="" />

              <div
                onClick={() => setMenu(false)}
                className="flex items-center gap-2 cursor-pointer"
              >
                <img
                  src={assets.dropdown_icon}
                  className="rotate-180 h-4"
                  alt=""
                />
                <b>Back</b>
              </div>
            </div>

            <div className="mt-20 flex flex-col gap-10 uppercase text-gray-700">
              <NavLink
                onClick={() => setMenu(false)}
                to={"/"}
                className={"w-full text-center py-4"}
              >
                <p>Home</p>
              </NavLink>
              <NavLink
                onClick={() => setMenu(false)}
                to={"/about"}
                className={"w-full text-center py-4"}
              >
                <p>about</p>
              </NavLink>
              <NavLink
                onClick={() => setMenu(false)}
                to={"/contact"}
                className={"w-full text-center py-4"}
              >
                <p>contact</p>
              </NavLink>
              <NavLink
                onClick={() => setMenu(false)}
                to={"/collection"}
                className={"w-full text-center py-4"}
              >
                <p>collection</p>
              </NavLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
