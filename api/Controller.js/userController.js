import User from "../Models/userModel.js";
import jwt from "jsonwebtoken";
import bcryptjs from "bcryptjs";

const Generatetoken = async (id) => {
  return jwt.sign({ id }, process.env.JWT);
};

const Signup = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const Existeduser = await User.findOne({ email });
    if (Existeduser) {
      return res.json({
        success: false,
        message: "User is registerd already",
      });
    }

    const hashpass = bcryptjs.hashSync(password, 10);

    if (password.length > 9) {
      return res.json({
        success: false,
        message: "Password length must be lesser than Nine letters",
      });
    }

    const Newuser = new User({ username, email, password: hashpass });
    const user = await Newuser.save();

    const token = await Generatetoken(user._id);

    res.json({
      success: true,
      token,
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};

const Login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const Existeduser = await User.findOne({ email });
    if (!Existeduser) {
      return res.json({
        success: false,
        message: "User not founded",
      });
    }

    const dec_pass = bcryptjs.compareSync(password, Existeduser.password);

    if (dec_pass) {
      const token = await Generatetoken(Existeduser._id);
      res.json({
        success: true,
        token,
      });
    } else {
      res.json({
        success: false,
        message: "Credientials error",
      });
    }
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};

const adminAuth = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (
      email === process.env.ADMIN_EMAIL &&
      password === process.env.ADMIN_PASSWORD
    ) {
      const token = jwt.sign(email + password, process.env.JWT);
      res.json({
        success: true,
        token,
      });
    } else {
      res.json({
        success: false,
        message: "Credientails error",
      });
    }
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};

export { Signup, Login, adminAuth };
