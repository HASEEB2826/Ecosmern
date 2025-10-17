import React from "react";

export const Newsletter = () => {
  return (
    <div className="text-center">
      <p className="text-2xl font-semibold mb-2">
        Lorem ipsum dolor sit amet consectetur adipisicing.
      </p>
      <p className="text-gray-600 font-semibold">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit
        recusandae aspernatur tempora magnam labore
      </p>
      <form className="border border-gray-300 flex items-center w-full sm:w-3/6 mx-auto pl-4 mt-4">
        <input
          type="text"
          placeholder="Enter email...."
          className="outline-none bg-transparent flex-1"
        />
        <button className="bg-slate-700 text-white uppercase px-10 sm:px-16 py-3">
          subcribe
        </button>
      </form>
    </div>
  );
};
