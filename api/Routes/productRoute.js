import express from "express";
import {
  Addproduct,
  Deleteproduct,
  Listproducts,
  Singleproduct,
} from "../Controller.js/productController.js";
import upload from "../Config/Multer.js";
import { Adminauth } from "../Middleware/Adminauth.js";
const route = express.Router();

route.post(
  "/add",
  Adminauth,
  upload.fields([
    { name: "image1", maxCount: 1 },
    { name: "image2", maxCount: 1 },
    { name: "image3", maxCount: 1 },
    { name: "image4", maxCount: 1 },
  ]),
  Addproduct
);

route.get("/list", Listproducts);

route.get("/single", Adminauth, Singleproduct);

route.delete("/delete", Adminauth, Deleteproduct);

export default route;
