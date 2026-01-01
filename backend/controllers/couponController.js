const couponService = require("../services/couponService");

const createCoupon = async (req, res, next) => {
  try {
    const coupon = await couponService.createCoupon(req.body);
    res.status(201).json(coupon);
  } catch (error) {
    res.status(400);
    next(error);
  }
};

const getCoupons = async (req, res, next) => {
  try {
    const coupons = await couponService.getAllCoupons();
    res.json(coupons);
  } catch (err) {
    next(err);
  }
};

const deleteCoupon = async (req, res, next) => {
  try {
    const result = await couponService.deleteCoupon(req.params.id);
    res.json(result);
  } catch (err) {
    res.status(404);
    next(err);
  }
};

module.exports = {
  createCoupon,
  getCoupons,
  deleteCoupon,
};
