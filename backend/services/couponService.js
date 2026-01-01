const Coupon = require("../models/Coupon");

class CouponService {
  async getAllCoupons() {
    const coupons = await Coupon.find({}).sort({ createdAt: -1 });
    return coupons;
  }

  async getCouponById(couponId) {
    const coupon = await Coupon.findById(couponId);
    if (!coupon) {
      throw new Error("Coupon not found");
    }
    return coupon;
  }

  async getCouponByCode(code) {
    const coupon = await Coupon.findOne({ code, isActive: true });
    return coupon;
  }

  async createCoupon(couponData) {
    const { code, discountPercentage, expiryDate, minPurchaseAmount } =
      couponData;

    // Check if coupon code already exists
    const exists = await Coupon.findOne({ code });
    if (exists) {
      throw new Error("Coupon code already exists");
    }

    const coupon = await Coupon.create({
      code,
      discountPercentage,
      expiryDate,
      minPurchaseAmount: minPurchaseAmount || 0,
      isActive: true,
    });

    return coupon;
  }

  async updateCoupon(couponId, couponData) {
    const coupon = await Coupon.findByIdAndUpdate(couponId, couponData, {
      new: true,
      runValidators: true,
    });

    if (!coupon) {
      throw new Error("Coupon not found");
    }

    return coupon;
  }

  async deleteCoupon(couponId) {
    const coupon = await Coupon.findByIdAndDelete(couponId);
    if (!coupon) {
      throw new Error("Coupon not found");
    }
    return { message: "Coupon deleted successfully" };
  }
}

module.exports = new CouponService();
