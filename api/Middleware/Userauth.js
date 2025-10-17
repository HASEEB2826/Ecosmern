import jwt from "jsonwebtoken";

export const Userauth = (req, res, next) => {
  try {
    const { token } = req.headers;

    if (!token) {
      return res.json({
        success: false,
        message: "Not authenticated",
      });
    }

    const dec_token = jwt.verify(token, process.env.JWT);

    if (!dec_token) {
      return res.json({
        success: false,
        message: "Not authorize",
      });
    }

    req.body.userId = dec_token.id;

    next();
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};
