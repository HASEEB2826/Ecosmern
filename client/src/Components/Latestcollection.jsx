import React, { useContext, useEffect, useState } from "react";
import { Title } from "./Title";
import { Shopcontext } from "../shopContext/Shopcontext";
import { Productitem } from "./Productitem";

export const Latestcollection = () => {
  const { products } = useContext(Shopcontext);
  const [Latestcoll, setLatestcoll] = useState([]);

  useEffect(() => {
    setLatestcoll(products.slice(0, 10));
  }, [products]);

  return (
    <div className="my-20">
      <div className="py-10 text-center sm:text-2xl text-xl">
        <Title text1={"LASTEST"} text2={"COLLECTION"} />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-7">
        {Latestcoll.map((item, index) => (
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
