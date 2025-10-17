import React from "react";
import { assets } from "../../public/assets/frontend_assets/assets";

export const Hero = () => {
  return (
    <div className="shadow-md border border-gray-400 rounded-md flex flex-col sm:flex-row">
      <div className="w-full flex items-center justify-center py-4 sm:py-0 sm:w-2/4">
        <div className="text-[#414141]">
          <div className="flex items-center gap-2">
            <p className="uppercase font-bold text-sm sm:text-base">
              our bestseller
            </p>
            <p className="bg-[#414141] w-12 h-[1px]"></p>
          </div>
          <h1 className="text-2xl md:text-4xl leading-relaxed py-2">
            Latest Arrivals
          </h1>
          <div className="flex items-center gap-2">
            <p className="bg-[#414141] w-12 h-[1px]"></p>
            <p className="uppercase font-bold text-sm sm:text-base">
              shop now
            </p>
          </div>
        </div>
      </div>

   <img src={assets.hero_img} className="sm:w-2/4 w-full" alt="" />
    </div>
  );
};
