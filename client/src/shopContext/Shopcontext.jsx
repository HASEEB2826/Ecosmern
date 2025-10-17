import React, { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { products } from "../../public/assets/frontend_assets/assets";
import axios from "axios";
import { toast } from "react-toastify";

const BACKENDURL = import.meta.env.VITE_BACKEND_URL;

export const Shopcontext = createContext();

export const ShopcontextProvider = ({ children }) => {
  const [search, setSearch] = useState("");
  const [Showsearch, setShowsearch] = useState(false);
  const [cartItem, setcartItem] = useState({});

  const [token, setToken] = useState("");
  const [products, setProducts] = useState([]);

  const navigate = useNavigate();

  const delivery_fee = 20;
  const currency = "$";

  //* Fetch products data

  const fetchProducts = async () => {
    try {
      const res = await axios.get(BACKENDURL + "/api/product/list", {});

      if (res.data.success) {
        setProducts(res.data.products);
      } else {
        toast.error("Products not fetch");
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  //* Add to cart products

  const addtoCart = async (itemId, size) => {
    let Cartdata = structuredClone(cartItem);

    if (Cartdata[itemId]) {
      if (Cartdata[itemId][size]) {
        Cartdata[itemId][size] += 1;
      } else {
        Cartdata[itemId][size] = 1;
      }
    } else {
      Cartdata[itemId] = {};
      Cartdata[itemId][size] = 1;
    }

    if (token) {
      try {
        const res = await axios.post(
          BACKENDURL + "/api/cart/add",
          {
            itemId,
            size,
          },
          {
            headers: {
              token: token,
            },
          }
        );

        console.log(res);

        if (res.data.success) {
          toast.success(res.data.message);
        } else {
          toast.error("Product not added");
        }
      } catch (error) {
        console.log(error);
      }
    }

    setcartItem(Cartdata);
  };

  //* Cart counting products

  const Cartcount = () => {
    let cartCount = 0;

    for (let itemId in cartItem) {
      for (let size in cartItem[itemId]) {
        try {
          if (cartItem[itemId][size]) {
            cartCount += cartItem[itemId][size];
          }
        } catch (error) {}
      }
    }

    return cartCount;
  };

  //* Cart Total products

  const CartTotal = () => {
    let cartTotal = 0;

    for (let itemId in cartItem) {
      let productInfo = products.find((product) => product._id === itemId);

      for (let size in cartItem[itemId]) {
        try {
          if (cartItem[itemId][size] > 0) {
            cartTotal += productInfo.price * cartItem[itemId][size];
          }
        } catch (error) {}
      }
    }

    return cartTotal;
  };

  //* Update cart products

  const Updatecart = async (itemId, size, quantity) => {
    let Cartdata = structuredClone(cartItem);

    Cartdata[itemId][size] = quantity;

    if (token) {
      try {
        const res = await axios.post(
          BACKENDURL + "/api/cart/update",
          {
            itemId,
            size,
            quantity,
          },
          {
            headers: {
              token: token,
            },
          }
        );

        if (res.data.success) {
          toast.success(res.data.message);
        } else {
          toast.error("Cart not updated");
        }
      } catch (error) {
        console.log(error);
      }
    }

    setcartItem(Cartdata);
  };

  useEffect(() => {
    // console.log(cartItem);
  }, [cartItem]);

  const fetchCartproducts = async (token) => {
    try {
      const res = await axios.post(
        BACKENDURL + "/api/cart/list",
        {},
        {
          headers: {
            token: token,
          },
        }
      );

      if (res.data.success) {
        setcartItem(res.data.cartData);
      } else {
        toast.error("Cart data not fetch");
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (!token && localStorage.getItem("token")) {
      setToken(localStorage.getItem("token"));
      fetchCartproducts(localStorage.getItem("token"));
    }
  }, []);

  const value = {
    products,
    delivery_fee,
    currency,
    search,
    setSearch,
    Showsearch,
    setShowsearch,
    addtoCart,
    Cartcount,
    CartTotal,
    cartItem,
    setcartItem,
    Updatecart,
    navigate,
    BACKENDURL,
    token,
    setToken,
  };

  return <Shopcontext.Provider value={value}>{children}</Shopcontext.Provider>;
};
