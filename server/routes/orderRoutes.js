
const express = require("express");
const Order = require("../models/Order");
const Product = require("../models/Product");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

// PLACE ORDER - CUSTOMER ONLY
router.post(
  "/",
  protect,
  authorize("customer"),
  async (req, res) => {
    try {
      const { items } = req.body;

      if (!Array.isArray(items) || items.length === 0) {
        return res.status(400).json({
          message: "Your cart is empty."
        });
      }

      const orderItems = [];
      let totalAmount = 0;

      // Validate every item before changing stock.
      for (const item of items) {
        const quantity = Number(item.quantity);

        if (!item.product || !Number.isInteger(quantity) || quantity < 1) {
          return res.status(400).json({
            message: "Invalid product or quantity."
          });
        }

        const product = await Product.findOne({
          _id: item.product,
          approved: true
        });

        if (!product || product.quantity < quantity) {
          return res.status(400).json({
            message: `Insufficient stock for ${product ? product.name : "a product"}.`
          });
        }

        orderItems.push({
          product: product._id,
          quantity,
          price: product.price
        });

        totalAmount += product.price * quantity;
      }

      // Reduce stock after validation.
      for (const item of orderItems) {
        const updated = await Product.findOneAndUpdate(
  {
    _id: item.product,
    quantity: { $gte: item.quantity }
  },
  {
    $inc: { quantity: -item.quantity }
  },
  {
    returnDocument: "after"
  }
);

        if (!updated) {
          return res.status(409).json({
            message: "Stock changed. Please refresh your cart and try again."
          });
        }
      }

      const order = await Order.create({
        customer: req.user._id,
        items: orderItems,
        totalAmount
      });

      res.status(201).json({
        message: "Order placed successfully.",
        order
      });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
);

// VIEW MY ORDERS
router.get("/my-orders", protect, async (req, res) => {
  try {
    const orders = await Order.find({
      customer: req.user._id
    })
      .populate("items.product", "name price")
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ADMIN VIEW ALL ORDERS
router.get(
  "/",
  protect,
  authorize("admin"),
  async (req, res) => {
    try {
      const orders = await Order.find()
        .populate("customer", "name email")
        .populate("items.product", "name")
        .sort({ createdAt: -1 });

      res.json(orders);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
);

module.exports = router;
