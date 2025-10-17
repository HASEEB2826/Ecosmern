import Order from "../Models/orderModel.js";
import User from "../Models/userModel.js";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SEC_KEY);

const currency = "usd";
const deliverycharges = 10;

const orderPlace = async (req, res) => {
  try {
    const { userId, items, amount, address } = req.body;

    const orderData = {
      userId,
      items,
      amount,
      address,
      paymentMethod: "COD",
      payment: false,
      date: Date.now(),
    };

    const order = new Order(orderData);

    await User.findByIdAndUpdate(userId, { cartData: {} });

    await order.save();

    res.json({
      success: true,
      message: "Order has been placed",
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};

const orderList = async (req, res) => {
  try {
    const { userId } = req.body;

    const orders = await Order.find({ userId });

    res.json({
      success: true,
      orders,
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};

const Allorders = async (req, res) => {
  try {
    const Ordersdata = await Order.find({});

    res.json({
      success: true,
      Ordersdata,
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};

const orderStatus = async (req, res) => {
  try {
    const { orderId, status } = req.body;

    const orderState = await Order.findByIdAndUpdate(orderId, { status });

    res.json({
      success: true,
      message: "Order status has been changed successfully",
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};

const orderStripe = async (req, res) => {
  try {
    const { userId, items, amount, address } = req.body;
    const { origin } = req.headers;

    const orderData = {
      userId,
      items,
      amount,
      address,
      paymentMethod: "STRIPE",
      payment: false,
      date: Date.now(),
    };

    const newOrder = new Order(orderData);
    await newOrder.save();

    let line_items = items.map((item) => ({
      price_data: {
        currency: currency,
        product_data: {
          name: item.name,
        },
        unit_amount: item.price * 100,
      },
      quantity: item.quantity,
    }));

    line_items.push({
      price_data: {
        currency: currency,
        product_data: {
          name: "Delivery charges",
        },
        unit_amount: deliverycharges * 100,
      },
      quantity: 1,
    });

    const session = await stripe.checkout.sessions.create({
      success_url: `${origin}/verify?success=true&orderId=${newOrder._id}`,
      cancel_url: `${origin}/verify?success=false&orderId=${newOrder._id}`,
      mode: "payment",
      line_items,
    });

    res.json({
      success: true,
      session_url: session.url,
    });
  } catch (error) {
    res.json({
      success: false,
      message: error,
    });
  }
};

const Verifystripe = async (req, res) => {
  try {
    const { orderId, success, userId } = req.body;

    if (success === "true") {
      await Order.findByIdAndUpdate(orderId, {
        payment: true,
      });
      await User.findByIdAndUpdate(userId, { cartData: {} });
      res.json({
        success: true,
      });
    } else {
      await Order.findByIdAndDelete(orderId);
      res.json({
        success: false,
      });
    }
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};

export {
  orderPlace,
  orderList,
  Allorders,
  orderStatus,
  orderStripe,
  Verifystripe,
};
