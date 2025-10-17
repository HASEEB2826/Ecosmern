import React, { useState } from "react";
import axios from "axios";
import { useContext } from "react";
import { Shopcontext } from "../shopContext/Shopcontext";
import { toast } from "react-toastify";

export const Login = () => {
  const { BACKENDURL, token, setToken, navigate } = useContext(Shopcontext);

  const [currentState, setcurrentState] = useState("Signup");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handelFormsubmit = async (e) => {
    e.preventDefault();

    try {
      if (currentState === "Signup") {
        const res = await axios.post(BACKENDURL + "/api/auth/signup", {
          username,
          email,
          password,
        });

        if (res.data.success) {
          setToken(localStorage.setItem("token", res.data.token));
          toast.success("New user has been created");
        } else {
          toast.error(res.data.message);
        }
      } else {
        const res = await axios.post(BACKENDURL + "/api/auth/login", {
          email,
          password,
        });

        if (res.data.success) {
          setToken(localStorage.setItem("token", res.data.token));
          toast.success("User has been login");
          navigate("/");
        } else {
          toast.error(res.data.message);
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <form
      onSubmit={handelFormsubmit}
      className="flex flex-col gap-2 max-w-md mx-auto items-center px-8 py-8"
    >
      <div className="inline-flex items-center gap-5">
        <p className="text-3xl font-semibold">{currentState}</p>
        <p className="bg-slate-600 w-12 h-[1.5px]"></p>
      </div>
      {currentState === "Signup" ? (
        <input
          type="text"
          className="w-full border border-gray-300 px-3 py-2 rounded-md"
          placeholder="Enter username..."
          onChange={(e) => setUsername(e.target.value)}
          value={username}
        />
      ) : (
        ""
      )}
      <input
        type="text"
        className="w-full border border-gray-300 px-3 py-2 rounded-md"
        placeholder="Enter email..."
        onChange={(e) => setEmail(e.target.value)}
        value={email}
      />
      <input
        type="text"
        className="w-full border border-gray-300 px-3 py-2 rounded-md"
        placeholder="Enter password..."
        onChange={(e) => setPassword(e.target.value)}
        value={password}
      />

      <div className="flex justify-between w-full">
        <p>Forget your password?</p>
        {currentState === "Signup" ? (
          <p
            className="hover:underline cursor-pointer"
            onClick={() => setcurrentState("Login")}
          >
            Login
          </p>
        ) : (
          <p
            className="hover:underline cursor-pointer"
            onClick={() => setcurrentState("Signup")}
          >
            Signup
          </p>
        )}
      </div>

      <button className="bg-slate-700 px-12 py-2 mt-2 rounded-md shadow-md text-white uppercase text-sm hover:bg-slate-500">
        {currentState}
      </button>
    </form>
  );
};
