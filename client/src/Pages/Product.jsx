import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Shopcontext } from "../shopContext/Shopcontext";
import { assets } from "../../public/assets/frontend_assets/assets";
import { Relatedproducts } from "../Components/Relatedproducts";

export const Product = () => {
  const { productId } = useParams();
  const { products, currency, addtoCart } = useContext(Shopcontext);
  const [Productdata, setProductdata] = useState(false);
  const [image, setImage] = useState("");
  const [size, setSize] = useState("");

  useEffect(() => {
    products.filter((item) => {
      if (item._id === productId) {
        setProductdata(item);
        setImage(item.image[0]);
        return null;
      }
    });
  }, [productId]);

  return Productdata ? (
    <div className="opacity-100 transition-opacity duration-300 ease-in">
      <div className="flex flex-col sm:flex-row gap-5">
        {/* Image section */}
        <div className="flex flex-1 flex-col-reverse sm:flex-row gap-5">
          <div className="flex sm:flex-col justify-between sm:justify-normal overflow-x-auto sm:w-[19.2%] w-full ">
            {Productdata.image.map((item, index) => (
              <img
                src={item}
                key={index}
                className="sm:w-full w-[22.3%] flex flex-shrink-0 sm:mb-2 cursor-pointer"
                alt=""
              />
            ))}
          </div>
          <div className="sm:w-[80%] w-full">
            <img src={image} className="w-full h-auto" alt="" />
          </div>
        </div>

        <div className="flex-1">
          <p className="text-3xl font-semibold mb-2">{Productdata.name}</p>

          <div className="flex items-center gap-0 mb-3">
            <img src={assets.star_icon} alt="" />
            <img src={assets.star_icon} alt="" />
            <img src={assets.star_icon} alt="" />
            <img src={assets.star_icon} alt="" />
            <img src={assets.star_dull_icon} alt="" />
            <sup>(122)</sup>
          </div>

          <p className="text-5xl font-bold text-gray-700 mb-5">
            {currency}
            {Productdata.price}
          </p>

          <p className="text-gray-600 w-full sm:w-3/4 mb-5">
            {Productdata.description}
          </p>

          <div className="mb-5">
            <p className="font-semibold text-xl mb-2">Select sizes</p>

            <div className="flex items-center gap-2">
              {Productdata.sizes.map((item, index) => (
                <button
                  onClick={() => setSize(item)}
                  className={`${
                    size === item ? "bg-purple-400" : "bg-slate-500"
                  } px-5 py-2 rounded-md text-white transition-all ease-in-out`}
                  key={index}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => addtoCart(Productdata._id, size)}
            className="bg-emerald-400 px-16 py-3 hover:bg-emerald-300 rounded-md text-white mb-5"
          >
            Add to cart
          </button>

          <div className="flex flex-col gap-2 text-gray-600">
            <p>Lorem ipsum dolor sit.</p>
            <p>Lorem ipsum dolor sit amet.</p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
          </div>
        </div>
      </div>

      <div className="my-20">
        <div className="flex items-center">
          <b className="border px-10 py-2 border-gray-400">Description</b>
          <p className="border px-10 py-2 border-gray-400">Reviews</p>
        </div>
        <div className="border border-gray-300 flex flex-col gap-8 px-10 py-10 text-gray-700">
          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nulla
            eaque illum at sed nobis ab dolorum iusto fugiat voluptatibus ex
            cumque quo ipsa quibusdam aliquid laborum, voluptas neque. Dicta,
            voluptas.
          </p>
          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nulla
            eaque illum at sed nobis ab dolorum iusto fugiat voluptatibus ex
            cumque quo ipsa quibusdam aliquid laborum, voluptas neque. Dicta,
            voluptas.
          </p>
        </div>
      </div>

      <Relatedproducts
        category={Productdata.category}
        subCategory={Productdata.subCategory}
      />
    </div>
  ) : (
    <div className="opacity-0"></div>
  );
};
