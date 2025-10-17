import express from "express";
import { Userauth } from "../Middleware/Userauth.js";
import {
  Allorders,
  orderList,
  orderPlace,
  orderStatus,
  orderStripe,
  Verifystripe,
} from "../Controller.js/orderController.js";
import { Adminauth } from "../Middleware/Adminauth.js";
const route = express.Router();

//* Admin features
route.post("/allorders", Adminauth, Allorders);
route.post("/status", Adminauth, orderStatus);

//* Place order features
route.post("/place", Userauth, orderPlace);
route.post("/stripe", Userauth, orderStripe);
route.post("/verify", Userauth, Verifystripe);

//* List order features
route.post("/list", Userauth, orderList);

export default route;
