import React, { useContext } from "react";
import { Title } from "./Title";
import { Shopcontext } from "../shopContext/Shopcontext";

export const Totalcart = () => {
  const { delivery_fee, CartTotal } = useContext(Shopcontext);

  return (
    <div>
      <div className="text-xl mb-3">
        <Title text1={"CART"} text2={"TOTAL"} />
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex justify-between items-center">
          <p>Subtotal</p>
          <p>${CartTotal()}.00</p>
        </div>
        <hr />
        <div className="flex justify-between items-center">
          <p>Delivery Fee</p>
          <p>${delivery_fee}.00</p>
        </div>
        <hr />
        <div className="flex justify-between items-center">
          <b>Total</b>
          <b>${CartTotal() === 0 ? 0 : CartTotal() + delivery_fee}.00</b>
        </div>
        <hr />
      </div>
    </div>
  );
};
