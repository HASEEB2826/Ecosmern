import React, { useEffect, useState } from "react";
import axios from "axios";
import { BACKENDURL } from "../App";
import { toast } from "react-toastify";
import { assets } from "../assets/admin_assets/assets";

export const List = ({ token }) => {
  const [listProduct, setListProduct] = useState([]);

  console.log(listProduct);

  const fetchlistProducts = async () => {
    if (!token) {
      return null;
    }

    try {
      const res = await axios.get(BACKENDURL + "/api/product/list", {});

      if (res.data.success) {
        setListProduct(res.data.products);
      } else {
        toast.error("Products not fetch!");
      }
    } catch (error) {
      console.log(error);
    }
  };

  const Handelproductdelete = async (productId) => {
    try {
      const res = await axios.delete(BACKENDURL + "/api/product/delete", {
        data: {
          productId: productId,
        },
        headers: {
          token: token,
        },
      });

      if (res.data.success) {
        toast.success(res.data.message);
        await fetchlistProducts();
      } else {
        toast.error("Products not fetch!");
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchlistProducts();
  }, [token]);

  return (
    <div>
      <p className="font-semibold mb-5 text-lg uppercase">All Products</p>

      <div className="hidden sm:grid sm:grid-cols-[1fr_2fr_1fr] md:grid-cols-[1fr_2fr_1fr_1fr_1fr] px-4 py-2 bg-purple-300 rounded-md shadow-md text-white">
        <b>Image</b>
        <b>Name</b>
        <b>Category</b>
        <b>Price</b>
        <b className="text-center">Action</b>
      </div>

      {listProduct.map((item, index) => (
        <div
          className="grid sm:grid-cols-[1fr_2fr_1fr] md:grid-cols-[1fr_2fr_1fr_1fr_1fr] px-4 py-2 items-center"
          key={index}
        >
          <img src={item.image[0]} className="w-16 sm:w-20" alt="" />

          <p>{item.name}</p>
          <p>{item.category}</p>
          <p>{item.price}</p>

          <img
            onClick={() => Handelproductdelete(item._id)}
            src={assets.binicon}
            className="h-4 opacity-50 hover:opacity-100 cursor-pointer  mx-auto"
            alt=""
          />
        </div>
      ))}
    </div>
  );
};
