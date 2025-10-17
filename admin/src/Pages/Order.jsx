import React from "react";
import axios from "axios";
import { BACKENDURL } from "../App";
import { useState } from "react";
import { useEffect } from "react";
import { toast } from "react-toastify";
import { assets } from "../assets/admin_assets/assets";

export const Order = ({ token }) => {
  const [ordersdata, setordersdata] = useState([]);

  const fetchOrdersdata = async () => {
    if (!token) {
      return null;
    }

    try {
      const res = await axios.post(
        BACKENDURL + "/api/order/allorders",
        {},
        {
          headers: {
            token: token,
          },
        }
      );

      console.log(res);

      if (res.data.success) {
        setordersdata(res.data.Ordersdata);
      } else {
        toast.error("data not fetch successfully");
      }
    } catch (error) {
      console.log(error);
    }
  };

  const orderState = async (e, orderId) => {
    try {
      const res = await axios.post(
        BACKENDURL + "/api/order/status",
        {
          status: e.target.value,
          orderId,
        },
        {
          headers: {
            token: token,
          },
        }
      );

      if (res.data.success) {
        await fetchOrdersdata();
        toast.success(res.data.message);
      } else {
        toast.error("Status not changed");
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchOrdersdata();
  }, [token]);

  return (
    <div>
      <p>All Orders Data</p>

      {ordersdata.map((order, index) => {
        return (
          <div
            key={index}
            className="grid sm:grid-cols-[1fr_3fr_1fr] items-center px-5 py-2 md:grid-cols-[1fr_3fr_1fr_1fr_1fr]"
          >
            <img src={assets.parcel_icon} className="w-14" alt="" />

            <div>
              <div>
                {order.items.map((item, idx) => {
                  if (idx === order.items.length - 1) {
                    return (
                      <p>
                        {item.name} {item.size} {item.quantity}{" "}
                      </p>
                    );
                  }
                })}
              </div>

              <p>{order.address.Firstname + " " + order.address.Lasttname}</p>

              <div>
                <p>{order.address.street + ", "}</p>

                <p>
                  {order.address.city +
                    ", " +
                    order.address.state +
                    ", " +
                    order.address.country +
                    ", " +
                    order.address.zipcode +
                    ", "}
                </p>
              </div>

              <p>{order.address.phone}</p>
            </div>

            <div>
              <p>Items: {order.items.length}</p>
              <p>Method: {order.paymentMethod}</p>
              <p>Payment: {order.payment ? "done" : "pending"}</p>
              <p>Date: {new Date(order.date).toLocaleDateString()}</p>
            </div>

            <p>${order.amount}</p>

            <select
              onChange={(e) => orderState(e, order._id)}
              value={order.status}
              className="px-3 py-2 rounded-md"
            >
              <option value="Order Places">Order Places</option>
              <option value="Packing">Packing</option>
              <option value="Shiped">Shiped</option>
              <option value="Out for Delivery">Out for Delivery</option>
              <option value="Delivered">Delivered</option>
            </select>
          </div>
        );
      })}
    </div>
  );
};
