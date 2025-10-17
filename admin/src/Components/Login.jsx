import React, { useState } from "react";
import axios from "axios";
import { BACKENDURL } from "../App";
import { toast } from "react-toastify";

export const Login = ({ setToken }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handelForm = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(BACKENDURL + "/api/auth/admin", {
        email,
        password,
      });

      console.log(res);
      

      if (res.data.success) {
        setToken(res.data.token);
        toast.success("Admin has been login");
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <form
      onSubmit={handelForm}
      className="flex justify-center items-center min-h-screen"
    >
      <div className="bg-white flex flex-col gap-2 rounded-md shadow-md max-w-2xl px-8 py-8">
        <p className="text-2xl font-semibold">Admin Panel</p>

        <div className="min-w-72 mb-2">
          <p className="font-semibold mb-2">Email address...</p>
          <input
            type="text"
            placeholder="youremail@g.com"
            className="w-full border border-gray-300 px-3 py-2 rounded-md"
            onChange={(e) => setEmail(e.target.value)}
            value={email}
          />
        </div>
        <div className="min-w-72 mb-2">
          <p className="font-semibold mb-2">Enter password...</p>
          <input
            type="text"
            placeholder="Your password"
            className="w-full border border-gray-300 px-3 py-2 rounded-md"
            onChange={(e) => setPassword(e.target.value)}
            value={password}
          />
        </div>

        <button type="submit" className="bg-purple-600 text-white py-2 rounded-md uppercase hover:bg-purple-200 transition-all ease-in-out">
          Login
        </button>
      </div>
    </form>
  );
};
