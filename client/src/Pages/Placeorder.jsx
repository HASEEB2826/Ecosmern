import React, { useContext, useState } from "react";
import { Title } from "../Components/Title";
import { Totalcart } from "../Components/Totalcart";
import { assets } from "../../public/assets/frontend_assets/assets";
import { Shopcontext } from "../shopContext/Shopcontext";
import axios from "axios";
import { toast } from "react-toastify";

export const Placeorder = () => {
  const [paymentMethod, setpaymentMethod] = useState("COD");
  const {
    CartTotal,
    cartItem,
    setcartItem,
    navigate,
    BACKENDURL,
    token,
    setToken,
    products,
    delivery_fee,
  } = useContext(Shopcontext);

  const [formdata, setFormdata] = useState({
    Firstname: "",
    Lasttname: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
    phone: "",
  });

  console.log(formdata);

  const handelFormdata = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    setFormdata((data) => ({ ...data, [name]: value }));
  };

  const handelFormsubmit = async (e) => {
    e.preventDefault();

    try {
      let orderinfo = [];

      for (let itemId in cartItem) {
        for (let size in cartItem[itemId]) {
          if (cartItem[itemId][size] > 0) {
            let itemInfo = structuredClone(
              products.find((product) => product._id === itemId)
            );

            if (itemInfo) {
              itemInfo.size = size;
              itemInfo.quantity = cartItem[itemId][size];
              orderinfo.push(itemInfo);
            }
          }
        }
      }

      let orderData = {
        items: orderinfo,
        address: formdata,
        amount: CartTotal() + delivery_fee,
      };

      switch (paymentMethod) {
        case "COD":
          const res = await axios.post(
            BACKENDURL + "/api/order/place",
            orderData,
            {
              headers: {
                token: token,
              },
            }
          );
          if (res.data.success) {
            navigate("/collection");
            toast.success("Order has been placed");
            setcartItem({});
          } else {
            toast.error("Order not placed");
          }

          break;

        case "stripe":
          const resStripe = await axios.post(
            BACKENDURL + "/api/order/stripe",
            orderData,
            {
              headers: {
                token: token,
              },
            }
          );

          console.log(resStripe);

          if (resStripe.data.success) {
            const { session_url } = resStripe.data;
            window.location.replace(session_url);
            console.log(resStripe);
          } else {
            toast.error("not working stripe");
          }

          break;

        default:
          break;
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <form
      onSubmit={handelFormsubmit}
      className="border-t-2 pt-14 flex flex-col gap-12 lg:flex-row justify-between"
    >
      <div className="w-full lg:w-[470px] flex flex-col gap-2">
        <div className="text-xl">
          <Title text1={"ORDER"} text2={"INFORMATION"} />
        </div>

        <div className="flex items-center gap-2 justify-between">
          <input
            type="text"
            placeholder="Enter Fitstname"
            className="w-full border border-gray-300 px-3 py-2 rounded-md"
            onChange={handelFormdata}
            value={formdata.Firstname}
            name="Firstname"
          />
          <input
            type="text"
            placeholder="Enter Lastname"
            className="w-full border border-gray-300 px-3 py-2 rounded-md"
            onChange={handelFormdata}
            value={formdata.Lasttname}
            name="Lasttname"
          />
        </div>
        <input
          type="text"
          placeholder="Enter Email"
          className="w-full border border-gray-300 px-3 py-2 rounded-md"
          onChange={handelFormdata}
          value={formdata.email}
          name="email"
        />
        <input
          type="text"
          placeholder="Enter Street"
          className="w-full border border-gray-300 px-3 py-2 rounded-md"
          onChange={handelFormdata}
          value={formdata.street}
          name="street"
        />
        <div className="flex items-center gap-2 justify-between">
          <input
            type="text"
            placeholder="Enter City"
            className="w-full border border-gray-300 px-3 py-2 rounded-md"
            onChange={handelFormdata}
            value={formdata.city}
            name="city"
          />
          <input
            type="text"
            placeholder="Enter State"
            className="w-full border border-gray-300 px-3 py-2 rounded-md"
            onChange={handelFormdata}
            value={formdata.state}
            name="state"
          />
        </div>
        <div className="flex items-center gap-2 justify-between">
          <input
            type="text"
            placeholder="Enter Zipcode"
            className="w-full border border-gray-300 px-3 py-2 rounded-md"
            onChange={handelFormdata}
            value={formdata.zipcode}
            name="zipcode"
          />
          <input
            type="text"
            placeholder="Enter Country"
            className="w-full border border-gray-300 px-3 py-2 rounded-md"
            onChange={handelFormdata}
            value={formdata.country}
            name="country"
          />
        </div>
        <input
          type="text"
          placeholder="Enter Phone"
          className="w-full border border-gray-300 px-3 py-2 rounded-md"
          onChange={handelFormdata}
          value={formdata.phone}
          name="phone"
        />
      </div>

      <div className="my-10">
        <div className="w-full lg:w-[470px] mb-10">
          <Totalcart />
        </div>

        <div>
          <div>
            <Title text1={"PAYMENT"} text2={"METHOD"} />
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <div
              onClick={() => setpaymentMethod("stripe")}
              className="flex items-center border border-gray-300 px-5 py-2 rounded-md cursor-pointer"
            >
              <p
                className={`min-w-3 h-3 ${
                  paymentMethod === "stripe" ? "bg-green-400" : ""
                } border border-gray-400 rounded-full`}
              ></p>
              <img src={assets.stripe_logo} className="h-4 mx-2" alt="" />
            </div>
            <div
              onClick={() => setpaymentMethod("razorpay")}
              className="flex items-center border border-gray-300 px-5 py-2 rounded-md cursor-pointer"
            >
              <p
                className={`min-w-3 h-3 ${
                  paymentMethod === "razorpay" ? "bg-green-400" : ""
                } border border-gray-400 rounded-full`}
              ></p>
              <img src={assets.razorpay_logo} className="h-4 mx-2" alt="" />
            </div>
            <div
              onClick={() => setpaymentMethod("COD")}
              className="flex items-center border border-gray-300 px-5 py-2 rounded-md cursor-pointer"
            >
              <p
                className={`min-w-3 h-3 
                    ${paymentMethod === "COD" ? "bg-green-400" : ""} 
                 border border-gray-400 rounded-full`}
              ></p>
              <p className="mx-4 text-gray-600 uppercase text-xs">
                Cash on Delivery
              </p>
            </div>
          </div>
        </div>

        <div className="w-full text-end my-10">
          <button className="bg-slate-700 text-white px-20 py-3 rounded-md shadow-md uppercase hover:bg-slate-600 transition-all">
            Place order
          </button>
        </div>
      </div>
    </form>
  );
};
