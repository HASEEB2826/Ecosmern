import React, { useEffect, useState } from "react";
import { Navbar } from "./Components/Navbar";
import { Sidebar } from "./Components/Sidebar";
import { Route, Routes } from "react-router-dom";
import { Add } from "./Pages/Add";
import { Order } from "./Pages/Order";
import { List } from "./Pages/List";
import { Login } from "./Components/Login";
import { ToastContainer } from "react-toastify";

export const BACKENDURL = import.meta.env.VITE_BACKEND_URL;

export const App = () => {
  const [token, setToken] = useState(
    localStorage.getItem("token") ? localStorage.getItem("token") : ""
  );

  useEffect(() => {
    localStorage.setItem("token", token);
  }, [token]);

  return (
    <div className="bg-slate-50 min-h-screen">
      <ToastContainer position="top-left" />

      {token === "" ? (
        <Login setToken={setToken} />
      ) : (
        <>
          <Navbar setToken={setToken} />
          <hr />

          <div className="flex w-full">
            <Sidebar />

            <div className="text-sm text-gray-700 my-10 w-[70%] ml-[max(5vw,25px)] ">
              <Routes>
                <Route path="/add" element={<Add token={token} />} />
                <Route path="/list" element={<List token={token} />} />
                <Route path="/orders" element={<Order token={token} />} />
              </Routes>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
