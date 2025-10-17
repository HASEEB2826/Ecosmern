import React from "react";

export const Title = ({ text1, text2 }) => {
  return (
    <div className="inline-flex items-center gap-4">
      <p className="font-semibold text-gray-800">
        {text1} <span className="font-normal text-gray-600">{text2}</span>
      </p>
      <p className="bg-[#414141] w-8 sm:w-16 h-[1.5px] sm:h-[2px] "></p>
    </div>
  );
};
