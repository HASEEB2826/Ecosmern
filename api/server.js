import express from "express";
import "dotenv/config";
import Connectdb from "./Config/Connectdb.js";
import cors from "cors";

import userRoute from "./Routes/userRoute.js";
import productRoute from "./Routes/productRoute.js";
import cartRoute from "./Routes/cartRoute.js";
import orderRoute from "./Routes/orderRoute.js";

import Cloudinaryconnect from "./Config/Cloudinaryconnect.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Backend is running",
  });
});

app.listen(PORT, () => {
  console.log(`App is running on port ${PORT}`);
});

Connectdb();
Cloudinaryconnect();

app.use("/api/auth", userRoute);
app.use("/api/product", productRoute);
app.use("/api/cart", cartRoute);
app.use("/api/order", orderRoute);
