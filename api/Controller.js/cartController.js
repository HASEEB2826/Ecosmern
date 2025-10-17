import User from "../Models/userModel.js";

const addtoCart = async (req, res) => {
  try {
    const { userId, itemId, size } = req.body;

    const userData = await User.findById(userId);
    const cartData = userData.cartData;

    if (cartData[itemId]) {
      if (cartData[itemId][size]) {
        cartData[itemId][size] += 1;
      } else {
        cartData[itemId][size] = 1;
      }
    } else {
      cartData[itemId] = {};
      cartData[itemId][size] = 1;
    }

    await User.findByIdAndUpdate(userId, { $set: { cartData } });
    res.json({
      success: true,
      message: "Product is added to cart",
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};

const listCart = async (req, res) => {
  try {
    const { userId } = req.body;

    const userData = await User.findById(userId);
    const cartData = userData.cartData;

    res.json({
      success: true,
      cartData,
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};

const updateCart = async (req, res) => {
  try {
    const { userId, itemId, size, quantity } = req.body;

    const userData = await User.findById(userId);
    const cartData = userData.cartData;

    cartData[itemId][size] = quantity;

    await User.findByIdAndUpdate(userId, { cartData });

    res.json({
      success: true,
      message: "Cart has been updated",
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};

export { addtoCart, listCart, updateCart };
