import React, { useState } from "react";
import axios from "axios";
import { assets } from "../assets/admin_assets/assets";
import { BACKENDURL } from "../App";
import { toast } from "react-toastify";

export const Add = ({ token }) => {
  const [image1, setImage1] = useState(false);
  const [image2, setImage2] = useState(false);
  const [image3, setImage3] = useState(false);
  const [image4, setImage4] = useState(false);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Men");
  const [subCategory, setsubCategory] = useState("Topwear");
  const [sizes, setSizes] = useState([]);
  const [bestseller, setBestseller] = useState(false);
  const [loading, setLoading] = useState(false);

  const handelFormproducts = async (e) => {
    e.preventDefault();

    try {
      const formdata = new FormData();

      image1 && formdata.append("image1", image1);
      image2 && formdata.append("image2", image2);
      image3 && formdata.append("image3", image3);
      image4 && formdata.append("image4", image4);

      formdata.append("name", name);
      formdata.append("description", description);
      formdata.append("price", price);
      formdata.append("category", category);
      formdata.append("subCategory", subCategory);
      formdata.append("sizes", JSON.stringify(sizes));
      formdata.append("bestseller", bestseller);

      setLoading(true);

      const res = await axios.post(BACKENDURL + "/api/product/add", formdata, {
        headers: {
          token: token,
        },
      });

      if (res.data.success) {
        toast.success(res.data.message);
        setLoading(false);

        setImage1(false);
        setImage2(false);
        setImage3(false);
        setImage4(false);

        setName("");
        setDescription("");
        setPrice("");
        setCategory("Men");
        setsubCategory("Topwear");
        setSizes([]);
        setBestseller(false);
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <form onSubmit={handelFormproducts} className="flex flex-col gap-4">
      <div>
        <p className="font-semibold mb-2">Upload Images:</p>

        <div className="flex gap-4 items-center">
          <label htmlFor="image1">
            <img
              src={!image1 ? assets.upload_area : URL.createObjectURL(image1)}
              className="w-16 sm:w-20 cursor-pointer hover:translate-y-[-8px] transition-all ease-in-out shadow-lg"
              alt=""
            />
            <input
              onChange={(e) => setImage1(e.target.files[0])}
              type="file"
              id="image1"
              hidden
              accept="image/*"
            />
          </label>
          <label htmlFor="image2">
            <img
              src={!image2 ? assets.upload_area : URL.createObjectURL(image2)}
              className="w-16 sm:w-20 cursor-pointer hover:translate-y-[-8px] transition-all ease-in-out shadow-lg"
              alt=""
            />
            <input
              onChange={(e) => setImage2(e.target.files[0])}
              type="file"
              id="image2"
              hidden
              accept="image/*"
            />
          </label>
          <label htmlFor="image3">
            <img
              src={!image3 ? assets.upload_area : URL.createObjectURL(image3)}
              className="w-16 sm:w-20 cursor-pointer hover:translate-y-[-8px] transition-all ease-in-out shadow-lg"
              alt=""
            />
            <input
              onChange={(e) => setImage3(e.target.files[0])}
              type="file"
              id="image3"
              hidden
              accept="image/*"
            />
          </label>
          <label htmlFor="image4">
            <img
              src={!image4 ? assets.upload_area : URL.createObjectURL(image4)}
              className="w-16 sm:w-20 cursor-pointer hover:translate-y-[-8px] transition-all ease-in-out shadow-lg"
              alt=""
            />
            <input
              onChange={(e) => setImage4(e.target.files[0])}
              type="file"
              id="image4"
              hidden
              accept="image/*"
            />
          </label>
        </div>
      </div>

      <div>
        <p className="font-semibold mb-2">Enter product name</p>
        <input
          type="text"
          placeholder="Enter name..."
          className="w-full max-w-[450px] px-3 py-2 rounded-md border border-gray-300"
          onChange={(e) => setName(e.target.value)}
          value={name}
        />
      </div>

      <div>
        <p className="font-semibold mb-2">Enter description name</p>
        <textarea
          type="text"
          placeholder="Enter description..."
          className="w-full max-w-[450px] px-3 py-2 rounded-md border border-gray-300"
          onChange={(e) => setDescription(e.target.value)}
          value={description}
        />
      </div>

      <div className="w-full flex flex-col sm:flex-row gap-5 items-center">
        <div>
          <p className="font-semibold mb-2">Select category</p>
          <select
            onChange={(e) => setCategory(e.target.value)}
            name=""
            id=""
            className="px-3 py-2 rounded-md"
          >
            <option value="Men">Men</option>
            <option value="Women">Women</option>
            <option value="Kids">Kids</option>
          </select>
        </div>

        <div>
          <p className="font-semibold mb-2">Select subcategory</p>
          <select
            onChange={(e) => setsubCategory(e.target.value)}
            name=""
            id=""
            className="px-3 py-2 rounded-md"
          >
            <option value="Topwear">Topwear</option>
            <option value="Bottomwear">Bottomwear</option>
            <option value="Winterwear">Winterwear</option>
            <option value="Lingerie">Lingerie</option>
          </select>
        </div>

        <div>
          <p className="font-semibold mb-2">Enter Price</p>
          <input
            onChange={(e) => setPrice(e.target.value)}
            value={price}
            type="number"
            placeholder="$"
            className="w-full max-w-[100px] py-1 text-center rounded-md shadow-md border border-gray-300 bg-slate-100 text-black"
          />
        </div>
      </div>

      <div>
        <p className="font-semibold mb-2">Select size</p>

        <div className="flex flex-col items-start sm:flex-row gap-5 w-full">
          <div
            onClick={() =>
              setSizes((prev) =>
                prev.includes("S")
                  ? prev.filter((item) => item !== "S")
                  : [...prev, "S"]
              )
            }
          >
            <p
              className={`${
                sizes.includes("S") ? "bg-purple-600" : "bg-purple-400"
              } text-white px-4 py-2 rounded-md shadow-md cursor-pointer`}
            >
              S
            </p>
          </div>
          <div
            onClick={() =>
              setSizes((prev) =>
                prev.includes("M")
                  ? prev.filter((item) => item !== "M")
                  : [...prev, "M"]
              )
            }
          >
            <p
              className={`${
                sizes.includes("M") ? "bg-purple-600" : "bg-purple-400"
              } text-white px-4 py-2 rounded-md shadow-md cursor-pointer`}
            >
              M
            </p>
          </div>
          <div
            onClick={() =>
              setSizes((prev) =>
                prev.includes("L")
                  ? prev.filter((item) => item !== "L")
                  : [...prev, "L"]
              )
            }
          >
            <p
              className={`${
                sizes.includes("L") ? "bg-purple-600" : "bg-purple-400"
              } text-white px-4 py-2 rounded-md shadow-md cursor-pointer`}
            >
              L
            </p>
          </div>
          <div
            onClick={() =>
              setSizes((prev) =>
                prev.includes("XL")
                  ? prev.filter((item) => item !== "XL")
                  : [...prev, "XL"]
              )
            }
          >
            <p
              className={`${
                sizes.includes("XL") ? "bg-purple-600" : "bg-purple-400"
              } text-white px-4 py-2 rounded-md shadow-md cursor-pointer`}
            >
              XL
            </p>
          </div>
          <div
            onClick={() =>
              setSizes((prev) =>
                prev.includes("XXL")
                  ? prev.filter((item) => item !== "XXL")
                  : [...prev, "XXL"]
              )
            }
          >
            <p
              className={`${
                sizes.includes("XXL") ? "bg-purple-600" : "bg-purple-400"
              } text-white px-4 py-2 rounded-md shadow-md cursor-pointer`}
            >
              XXL
            </p>
          </div>
        </div>
      </div>

      <div>
        <label htmlFor="bestseller" className="flex gap-3 text-lg">
          <input
            id="bestseller"
            onClick={() => setBestseller(!bestseller)}
            type="checkbox"
          />
          Add to bestseller
        </label>
      </div>

      <button className="bg-green-500 hover:bg-green-400 text-white w-[200px] py-3 uppercase ">
        {loading ? (
          <p className="border border-gray-800 h-6 w-6 border-t-white animate-spin mx-auto rounded-full"></p>
        ) : (
          "Add product"
        )}
      </button>
    </form>
  );
};
