const express = require("express");
const {
  createOrder,
  getUserOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
  validateCoupon,
  getAnalytics,
} = require("../controllers/orderController");
const { protect, admin, optionalAuth } = require("../middleware/auth");

const router = express.Router();

router.post("/", optionalAuth, createOrder);
router.get("/myorders", protect, getUserOrders);
router.post("/validate-coupon", validateCoupon);
router.get("/analytics", protect, admin, getAnalytics);
router.get("/:id", optionalAuth, getOrderById);
router.get("/", protect, admin, getAllOrders);
router.put("/:id/status", protect, admin, updateOrderStatus);

module.exports = router;
