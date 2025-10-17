import React, { useContext, useEffect, useState } from "react";
import { Shopcontext } from "../shopContext/Shopcontext";
import { Title } from "../Components/Title";
import axios from "axios";

export const Order = () => {
  const { products, token, BACKENDURL } = useContext(Shopcontext);
  const [orderData, setorderData] = useState([]);

  console.log(orderData);

  const fetchOrderdata = async () => {
    if (!token) {
      return null;
    }

    try {
      const res = await axios.post(
        BACKENDURL + "/api/order/list",
        {},
        {
          headers: {
            token: token,
          },
        }
      );

      console.log(res);

      if (res.data.success) {
        let ordersInfo = [];

        res.data.orders.map((order) => {
          order.items.map((item) => {
            item["paymentMethod"] = order.paymentMethod;
            item["amount"] = order.amount;
            item["status"] = order.status;
            item["date"] = order.date;

            ordersInfo.push(item);
          });
        });

        setorderData(ordersInfo);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchOrderdata();
  }, [token]);

  return (
    <div className="border-t-2 pt-10 ">
      <div className="text-2xl mb-10">
        <Title text1={"MY"} text2={"ORDERS"} />
      </div>

      {orderData.map((item, index) => (
        <div
          key={index}
          className="flex flex-col sm:flex-row gap-4 justify-between border-t border-b py-4"
        >
          <div className="flex items-center gap-3">
            <img src={item.image[0]} className="w-16 sm:w-20" alt="" />

            <div className="flex flex-col gap-1">
              <p className="text-sm sm:text-base font-semibold">{item.name}</p>

              <div className="flex items-center gap-2 sm:text-sm text-xs">
                <p>Quantity: {item.quantity}</p>
                <p>Size: {item.size}</p>
                <p>Price: ${item.price}</p>
              </div>

              <p className="font-semibold text-xs text-gray-800">
                Date:{" "}
                <span className="font-normal text-gray-600">
                  {new Date(item.date).toLocaleDateString()}
                </span>
              </p>

              <p className="font-semibold text-xs text-gray-800">
                PaymentMethod:{" "}
                <span className="font-normal text-gray-600">
                  {item.paymentMethod}
                </span>
              </p>
            </div>
          </div>

          <div className="flex w-full sm:w-2/4 justify-between items-center">
            <div className="flex items-center gap-2">
              <p className="min-w-3 h-3 bg-green-400 rounded-full border border-gray-300"></p>
              <p className="font-semibold">{item.status}</p>
            </div>

            <button
              onClick={() => fetchOrderdata()}
              className="border border-gray-400 hover:bg-slate-50 px-10 py-2 transition-all ease-in-out text-sm"
            >
              Track Order
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
