import express from "express";
import { Userauth } from "../Middleware/Userauth.js";
import { addtoCart, listCart, updateCart } from "../Controller.js/cartController.js";
const route = express.Router();

route.post("/add", Userauth, addtoCart);

route.post("/list", Userauth, listCart);

route.post("/update", Userauth, updateCart);

export default route;
