import React from "react";
import { assets } from "../../public/assets/frontend_assets/assets";

export const Policy = () => {
  return (
    <div className="flex flex-col gap-16 text-center sm:flex-row my-20 sm:gap-10 sm:justify-around">
      <div>
        <img src={assets.quality_icon} className="w-12 mx-auto mb-2" alt="" />
        <p className="font-semibold text-gray-700">
          Lorem ipsum dolor sit amet.
        </p>
        <p className="text-gray-600">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit.
        </p>
      </div>
      <div>
        <img src={assets.exchange_icon} className="w-12 mx-auto mb-2" alt="" />
        <p className="font-semibold text-gray-700">
          Lorem ipsum dolor sit amet.
        </p>
        <p className="text-gray-600">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit.
        </p>
      </div>
      <div>
        <img src={assets.support_img} className="w-12 mx-auto mb-2" alt="" />
        <p className="font-semibold text-gray-700">
          Lorem ipsum dolor sit amet.
        </p>
        <p className="text-gray-600">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit.
        </p>
      </div>
    </div>
  );
};
