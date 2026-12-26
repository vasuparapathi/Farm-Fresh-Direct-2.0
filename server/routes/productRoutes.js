
const express = require("express");
const path = require("path");
const fs = require("fs");

const Product = require("../models/Product");
const { protect, authorize } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const router = express.Router();

// GET ALL PRODUCTS
router.get("/", async (req, res) => {
  try {
    const products = await Product.find({
      approved: true,
      quantity: { $gt: 0 }
    })
      .populate("farmer", "name")
      .sort({ createdAt: -1 });

    res.json(products);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// ADD PRODUCT WITH IMAGE OR IMAGE URL
router.post(
  "/",
  protect,
  authorize("farmer"),
  upload.single("image"),
  async (req, res) => {
    try {
      // Ensure request body exists
      const body = req.body || {};

      const {
        name,
        description,
        price,
        quantity,
        category,
        imageUrl
      } = body;

      // Validate required fields
      if (
        !name ||
        price === undefined ||
        quantity === undefined ||
        price === "" ||
        quantity === ""
      ) {
        return res.status(400).json({
          message: "Name, price and quantity are required."
        });
      }

      // Validate price and quantity
      if (
        !Number.isFinite(Number(price)) ||
        !Number.isFinite(Number(quantity)) ||
        Number(price) < 0 ||
        Number(quantity) < 0
      ) {
        return res.status(400).json({
          message: "Enter valid price and quantity."
        });
      }

      // Uploaded file takes priority over image URL
      const finalImageUrl = req.file
        ? `/uploads/${req.file.filename}`
        : (imageUrl || "").trim();

      const product = await Product.create({
        name: name.trim(),
        description: description || "",
        price: Number(price),
        quantity: Number(quantity),
        category: category || "Vegetables",
        imageUrl: finalImageUrl,
        farmer: req.user._id
      });

      res.status(201).json({
        success: true,
        message: "Product added successfully.",
        product
      });

    } catch (error) {
      // Remove uploaded file if product creation fails
      if (req.file) {
        const filePath = path.join(
          __dirname,
          "../uploads",
          req.file.filename
        );

        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
        }
      }

      console.error("Product creation error:", error);

      res.status(500).json({
        message: error.message || "Unable to add product."
      });
    }
  }
);

// DELETE PRODUCT
router.delete("/:id", protect, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found."
      });
    }

    if (
      req.user.role !== "admin" &&
      product.farmer.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        message: "You cannot delete another farmer's product."
      });
    }

    await product.deleteOne();

    res.json({
      success: true,
      message: "Product deleted successfully."
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

module.exports = router;
