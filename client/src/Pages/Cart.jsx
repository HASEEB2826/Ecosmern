import React, { useContext, useEffect, useState } from "react";
import { Title } from "../Components/Title";
import { Shopcontext } from "../shopContext/Shopcontext";
import { assets } from "../../public/assets/frontend_assets/assets";
import { Totalcart } from "../Components/Totalcart";

export const Cart = () => {
  const { products, cartItem, Updatecart, navigate } = useContext(Shopcontext);
  const [Cartdata, setCartdata] = useState([]);

  useEffect(() => {
    let tempData = [];

    for (let itemId in cartItem) {
      for (let size in cartItem[itemId]) {
        if (cartItem[itemId][size] > 0) {
          tempData.push({
            _id: itemId,
            size: size,
            quantity: cartItem[itemId][size],
          });
        }
      }
    }

    setCartdata(tempData);
  }, [cartItem]);

  return (
    <div className="border-t-2 pt-10">
      <div className="text-2xl mb-5">
        <Title text1={"YOUR"} text2={"CART"} />
      </div>

      <div>
        {Cartdata.map((item, index) => {
          let productInfo = products.find(
            (product) => product._id === item._id
          );

          return (
            <div
              key={index}
              className="border-t border-b py-4 grid grid-cols-[3fr_1fr_0.5fr] sm:grid-cols-[3fr_1fr_1fr] items-center"
            >
              <div className="flex items-center gap-3">
                <img
                  src={productInfo.image[0]}
                  className="w-16 sm:w-24 shadow-md rounded-md"
                  alt=""
                />

                <div>
                  <p className="text-xs sm:text-base font-semibold">
                    {productInfo.name}
                  </p>

                  <div className="flex items-center gap-3 mt-3">
                    <p className="bg-slate-400 text-white px-5 py-1 rounded-lg">
                      {item.size}
                    </p>
                    <p>${productInfo.price}</p>
                  </div>
                </div>
              </div>

              <input
                type="number"
                defaultValue={item.quantity}
                className="sm:max-w-20 max-w-12 py-3 border border-gray-300 rounded-xl text-center"
                onChange={(e) =>
                  e.target.value === "" || e.target.value === 0
                    ? null
                    : Updatecart(item._id, item.size, Number(e.target.value))
                }
              />

              <img
                src={assets.bin_icon}
                className="h-5 cursor-pointer hover:opacity-100 opacity-50 transition-all hover:translate-y-[-10px]"
                alt=""
                onClick={() => Updatecart(item._id, item.size, 0)}
              />
            </div>
          );
        })}
      </div>

      <div className="flex justify-end my-20">
        <div className="w-full sm:w-[450px]">
          <Totalcart />

          <div className="w-full text-end my-10">
            <button
              onClick={() => navigate("/place-order")}
              className="bg-slate-700 text-white px-20 py-3 rounded-md shadow-md uppercase hover:bg-slate-600 transition-all"
            >
              Check out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
