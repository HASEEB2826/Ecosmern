import React, { useContext, useEffect, useState } from "react";
import { assets } from "../../public/assets/frontend_assets/assets";
import { Title } from "../Components/Title";
import { Shopcontext } from "../shopContext/Shopcontext";
import { Productitem } from "../Components/Productitem";

export const Collection = () => {
  const [filterMenu, setfilterMenu] = useState(false);
  const { products, search, setSearch, Showsearch, setShowsearch } =
    useContext(Shopcontext);
  const [filterProducts, setfilterProducts] = useState([]);

  const [category, setCategory] = useState([]);
  const [subCategory, setsubCategory] = useState([]);
  const [sortType, setsortType] = useState("relative");

  const Togglecategory = (e) => {
    if (category.includes(e.target.value)) {
      setCategory((prev) => prev.filter((item) => item !== e.target.value));
    } else {
      setCategory((prev) => [...prev, e.target.value]);
    }
  };

  const TogglesubCategory = (e) => {
    if (subCategory.includes(e.target.value)) {
      setsubCategory((prev) => prev.filter((item) => item !== e.target.value));
    } else {
      setsubCategory((prev) => [...prev, e.target.value]);
    }
  };

  const Applfilter = () => {
    let productsCpy = products.slice();

    if (Showsearch && search) {
      productsCpy = productsCpy.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category.length > 0) {
      productsCpy = productsCpy.filter((item) =>
        category.includes(item.category)
      );
    }

    if (subCategory.length > 0) {
      productsCpy = productsCpy.filter((item) =>
        subCategory.includes(item.subCategory)
      );
    }

    setfilterProducts(productsCpy);
  };

  const Togglesort = () => {
    let productsCpy = [...filterProducts];

    switch (sortType) {
      case "hightolow":
        productsCpy.sort((a, b) => a.price - b.price);
        break;

      case "lowtohigh":
        productsCpy.sort((a, b) => b.price - a.price);
        break;

      default:
        Applfilter();
        break;
    }

    setfilterProducts(productsCpy);
  };

  useEffect(() => {
    Togglesort();
  }, [sortType]);

  useEffect(() => {
    Applfilter();
  }, [category, subCategory, search, Showsearch]);

  useEffect(() => {
    setfilterProducts(products);
  }, [products]);

  return (
    <div className="border-t-2 pt-10 flex flex-col sm:flex-row gap-5">
      <div className="min-w-60">
        <p className="text-xl font-semibold uppercase flex items-center gap-3">
          filters
          <img
            src={assets.dropdown_icon}
            className={`${
              filterMenu ? "rotate-90" : ""
            } h-4 cursor-pointer sm:hidden`}
            onClick={() => setfilterMenu(!filterMenu)}
          />
        </p>

        <div
          className={`mt-2 border border-gray-300 px-5 py-2 rounded-md shadow-md transition-all duration-300 ease-in-out ${
            filterMenu
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          } sm:opacity-100 sm:translate-y-0 `}
        >
          <p className="text-sm font-semibold uppercase mb-2">categories:</p>

          <div className="flex flex-col gap-2 text-gray-700">
            <label className="flex items-center gap-2">
              <input onClick={Togglecategory} type="checkbox" value={"Men"} />
              Men
            </label>
            <label className="flex items-center gap-2">
              <input onClick={Togglecategory} type="checkbox" value={"Women"} />
              Women
            </label>
            <label className="flex items-center gap-2">
              <input onClick={Togglecategory} type="checkbox" value={"Kids"} />
              Kids
            </label>
          </div>
        </div>

        <div
          className={`mt-2 border border-gray-300 px-5 py-2 rounded-md shadow-md transition-all duration-300 ease-in-out ${
            filterMenu
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          } sm:opacity-100 sm:translate-y-0 `}
        >
          <p className="text-sm font-semibold uppercase mb-2">type:</p>

          <div className="flex flex-col gap-2 text-gray-700">
            <label className="flex items-center gap-2">
              <input
                onClick={TogglesubCategory}
                type="checkbox"
                value={"Topwear"}
              />
              Topwear
            </label>
            <label className="flex items-center gap-2">
              <input
                onClick={TogglesubCategory}
                type="checkbox"
                value={"Bottomwear"}
              />
              Bottomear
            </label>
            <label className="flex items-center gap-2">
              <input
                onClick={TogglesubCategory}
                type="checkbox"
                value={"Winterwear"}
              />
              Winterwear
            </label>
            <label className="flex items-center gap-2">
              <input
                onClick={TogglesubCategory}
                type="checkbox"
                value={"Lingerie"}
              />
              Lingerie
            </label>
          </div>
        </div>
      </div>

      <div className="flex-1">
        <div className="flex mb-8 items-center justify-between xl:text-xl text-lg">
          <Title text1={"ALL"} text2={"COLLECTION"} />
          <select
            onChange={(e) => setsortType(e.target.value)}
            value={sortType}
            name=""
            id=""
            className="text-sm px-5 xl:px-10 py-2 rounded-md shadow-md"
          >
            <option value="relative">SortBy: Relative</option>
            <option value="hightolow">SortBy: High to Low</option>
            <option value="lowtohigh">SortBy: Low to High</option>
          </select>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5 gap-y-7">
          {filterProducts.map((item, index) => (
            <Productitem
              id={item._id}
              image={item.image}
              name={item.name}
              price={item.price}
              key={index}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
