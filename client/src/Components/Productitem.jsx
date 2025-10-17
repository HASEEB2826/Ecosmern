import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { Shopcontext } from "../shopContext/Shopcontext";

export const Productitem = ({ id, image, name, price }) => {
  const { currency } = useContext(Shopcontext);

  return (
    <Link to={`/product/${id}`}>
      <div className="overflow-hidden relative hover:scale-105 transition-all ease-in-out">
        <img
          src={image[0]}
          className="opacity-100 shadow-md hover:opacity-20 transition-all ease-in-out rounded-md
        "
          alt=""
        />

        <img
          src={image[1]}
          className="absolute top-0 opacity-0 hover:opacity-100 transition-all ease-in-out rounded-md"
          alt=""
        />

        <p className="text-sm text-gray-600 truncate py-2">{name}</p>
        <p className="text-lg font-semibold">
          {currency}
          {price}
        </p>
      </div>
    </Link>
  );
};
