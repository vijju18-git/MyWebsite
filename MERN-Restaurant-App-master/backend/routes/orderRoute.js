const express = require("express");
const router = express.Router();
const Order = require("../models/orderModel");

router.post("/new", async (req, res) => {
  try {
    const order = new Order(req.body);
    await order.save();
    res.json({ message: "Order Saved Successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;