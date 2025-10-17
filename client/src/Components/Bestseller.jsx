import React, { useContext, useEffect, useState } from "react";
import { Shopcontext } from "../shopContext/Shopcontext";
import { Productitem } from "./Productitem";
import { Title } from "./Title";

export const Bestseller = () => {
  const [Bestseller, setBestseller] = useState([]);
  const { products } = useContext(Shopcontext);

  useEffect(() => {
    const fetchProducts = products.filter((product) => product.bestseller);
    setBestseller(fetchProducts.slice(0, 5));
  }, [products]);

  return (
    <div className="my-20">
      <div className="py-10 text-center sm:text-2xl text-xl">
        <Title text1={"BEST"} text2={"SELLER"} />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-7">
        {Bestseller.map((item, index) => (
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
  );
};
