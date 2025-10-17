import express from "express";
import { adminAuth, Login, Signup } from "../Controller.js/userController.js";
const route = express.Router();

route.post("/signup", Signup);
route.post("/login", Login);
route.post("/admin", adminAuth);

export default route;
