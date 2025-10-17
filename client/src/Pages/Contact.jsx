import React from "react";
import { Title } from "../Components/Title";
import { assets } from "../../public/assets/frontend_assets/assets";

export const Contact = () => {
  return (
    <div className="border-t-2 pt-10">
      <div className="text-xl text-center mb-10">
        <Title text1={"CONTACT"} text2={"US"} />
      </div>

      <div className="flex items-center justify-center gap-10 flex-col lg:flex-row my-20">
        <img
          src={assets.contact_img}
          className="w-full lg:w-[450px] rounded-lg shadow-md p-2"
          alt=""
        />

        <div className="flex flex-col gap-5 items-start text-gray-700">
          <b>Our Store</b>

          <p>
            Lorem, ipsum dolor.
            <br />
            Lorem ipsum dolor sit amet consectetur.
          </p>

          <p>
            Lorem, ipsum dolor.
            <br />
            Lorem ipsum dolor sit amet consectetur.
          </p>

          <b>Carrer at Forever</b>

          <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit.</p>

          <button className="border border-gray-400 px-12 py-3 rounded-md bg-slate-50 hover:bg-slate-100 transition-all ease-in-out uppercase text-sm">Explore Jobs</button>
        </div>
      </div>
    </div>
  );
};
