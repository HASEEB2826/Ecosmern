import React, { useContext, useEffect, useState } from "react";
import { Shopcontext } from "../shopContext/Shopcontext";
import { assets } from "../../public/assets/frontend_assets/assets";
import { useLocation } from "react-router-dom";

export const Searchbar = () => {
  const { search, setSearch, Showsearch, setShowsearch } =
    useContext(Shopcontext);

  const [visible, setvisible] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (location.pathname.includes("/collection")) {
      setvisible(true);
    } else {
      setvisible(false);
    }
  }, [location]);

  return Showsearch && visible ? (
    <div
      className={`border-t border-b bg-slate-50 text-center transition-all ease-in-out  ${
        Showsearch ? "translate-y-0" : "translate-y-10"
      } `}
    >
      <div className="border border-gray-300 inline-flex items-center mx-4 w-3/4 sm:w-1/2  my-3 rounded-full px-4 py-2">
        <input
          type="text"
          placeholder="Search..."
          className="flex-1 w-full outline-none bg-inherit"
          onChange={(e) => setSearch(e.target.value)}
          value={search}
        />
        <img src={assets.search_icon} className="w-4" alt="" />
      </div>

      <img
        src={assets.cross_icon}
        className="inline w-4 cursor-pointer opacity-50 hover:opacity-100"
        alt=""
        onClick={() => setShowsearch(false)}
      />
    </div>
  ) : null;
};
