const express = require("express");
const {
  createCoupon,
  getCoupons,
  deleteCoupon,
} = require("../controllers/couponController");
const { protect, admin } = require("../middleware/auth");

const router = express.Router();

router
  .route("/")
  .get(protect, admin, getCoupons)
  .post(protect, admin, createCoupon);

router.route("/:id").delete(protect, admin, deleteCoupon);

module.exports = router;
