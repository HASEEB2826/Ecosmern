import React from "react";
import { Navbar } from "./Components/Navbar";
import { Route, Routes } from "react-router-dom";
import { Home } from "./Pages/Home";
import { Footer } from "./Components/Footer";
import { Collection } from "./Pages/Collection";
import { Searchbar } from "./Components/Searchbar";
import { Product } from "./Pages/Product";
import { Cart } from "./Pages/Cart";
import { Placeorder } from "./Pages/Placeorder";
import { Order } from "./Pages/Order";
import { About } from "./Pages/About";
import { Login } from "./Pages/Login";
import { Contact } from "./Pages/Contact";
import { ToastContainer } from "react-toastify";
import { Verify } from "./Pages/Verify";

export const App = () => {
  return (
    <div className="mx-4 sm:mx-[5vw] md:mx-[7vw] lg:mx-[8vw]">
      <ToastContainer position="top-left" />

      <Navbar />

      <Searchbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/collection" element={<Collection />} />
        <Route path="/product/:productId" element={<Product />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/place-order" element={<Placeorder />} />
        <Route path="/orders" element={<Order />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/verify" element={<Verify />} />
      </Routes>

      <Footer />
    </div>
  );
};
