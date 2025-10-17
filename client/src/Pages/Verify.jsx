import { useContext } from "react";
import axios from "axios";
import { useSearchParams } from "react-router-dom";
import { Shopcontext } from "../shopContext/Shopcontext";
import { useEffect } from "react";

export const Verify = () => {
  const [searchParams, setsearchParams] = useSearchParams();
  const { setcartItem, Updatecart, navigate, BACKENDURL, token } =
    useContext(Shopcontext);

  let success = searchParams.get("success");
  let orderId = searchParams.get("orderId");

  const verifyPayment = async () => {
    try {
      const res = await axios.post(
        BACKENDURL + "/api/order/verify",
        {
          success,
          orderId,
        },
        {
          headers: {
            token: token,
          },
        }
      );

      if (res.data.success) {
        navigate("/order");
        setcartItem({});
      } else {
        navigate("/cart");
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    verifyPayment();
  }, [token]);

  return <div>Verify</div>;
};
