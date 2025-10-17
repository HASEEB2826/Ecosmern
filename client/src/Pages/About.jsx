import React from "react";
import { Title } from "../Components/Title";
import { assets } from "../../public/assets/frontend_assets/assets";

export const About = () => {
  return (
    <div className="border-t-2 pt-10">
      <div className="text-xl text-center mb-10">
        <Title text1={"ABOUT"} text2={"US"} />
      </div>

      <div className="flex flex-col lg:flex-row items-center gap-10">
        <img
          src={assets.about_img}
          className="w-full lg:w-[450px] rounded-lg shadow-md p-2"
          alt=""
        />

        <div className="flex flex-col gap-8 text-gray-700">
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique
            nulla iure magni voluptatum sit itaque dolores odit repellat veniam
            commodi? Cupiditate nisi laborum suscipit optio eum explicabo
            reiciendis quia fuga.
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique
            nulla iure magni voluptatum sit itaque dolores odit repellat veniam
            commodi? Cupiditate nisi laborum suscipit optio eum explicabo
            reiciendis quia fuga.
          </p>
          <b className="text-gray-800">Our Mission</b>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique
            nulla iure magni voluptatum sit itaque dolores odit repellat veniam
            commodi? Cupiditate nisi laborum suscipit optio eum explicabo
            reiciendis quia fuga.
          </p>
        </div>
      </div>

      <div className="my-20">
        <Title text1={"OUR"} text2={"MISSION"} />

        <div className="flex flex-col lg:flex-row gap-0 mt-8 text-center">
          <div className="text-sm border border-gray-300 px-12 sm:px-16 py-8 md:py-12 text-gray-700">
            <p className="font-semibold text-gray-800 text-md">
              Lorem ipsum dolor sit amet.
            </p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit.
              Perferendis cum dolores ad cupiditate dolore unde natus labore
              mollitia inventore quaerat.
            </p>
          </div>
          <div className="text-sm border border-gray-300 px-12 sm:px-16 py-8 md:py-12 text-gray-700">
            <p className="font-semibold text-gray-800 text-md">
              Lorem ipsum dolor sit amet.
            </p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit.
              Perferendis cum dolores ad cupiditate dolore unde natus labore
              mollitia inventore quaerat.
            </p>
          </div>
          <div className="text-sm border border-gray-300 px-12 sm:px-16 py-8 md:py-12 text-gray-700">
            <p className="font-semibold text-gray-800 text-md">
              Lorem ipsum dolor sit amet.
            </p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit.
              Perferendis cum dolores ad cupiditate dolore unde natus labore
              mollitia inventore quaerat.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
