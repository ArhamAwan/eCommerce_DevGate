const Order = require("../models/Order");
const Product = require("../models/Product");
const couponService = require("./couponService");

class OrderService {
  async createOrder(userId, orderData) {
    const { items, shippingAddress, paymentMethod, couponCode } = orderData;

    if (!items || items.length === 0) {
      throw new Error("No order items");
    }

    // Verify products and calculate subtotal
    let subtotal = 0;
    const orderItems = [];

    for (let item of items) {
      const product = await Product.findById(item.product);

      // Map frontend 'qty' to 'quantity' if needed
      const quantity = item.quantity || item.qty;

      if (!product) {
        throw new Error(`Product not found: ${item.product}`);
      }

      // Stock checks
      if (product.stock < quantity) {
        throw new Error(`Insufficient stock for ${product.name}`);
      }

      orderItems.push({
        product: product._id,
        name: product.name,
        price: product.price,
        quantity: quantity,
        image: product.image,
      });

      // Price * Qty
      subtotal += product.price * quantity;

      // Reduce stock
      product.stock -= quantity;
      product.sold = (product.sold || 0) + quantity;
      await product.save();
    }

    // --- Price Calculation Logic ---

    // 1. Discount (Coupon)
    let discount = 0;
    if (couponCode) {
      try {
        const coupon = await couponService.getCouponByCode(couponCode);
        if (coupon && coupon.expiryDate > Date.now()) {
          discount = (subtotal * coupon.discountPercentage) / 100;
        }
      } catch (error) {
        // Coupon not found or invalid - continue without discount
      }
    }

    // 2. Shipping Rules
    // Free shipping if subtotal > $100
    const shippingThreshold = 100;
    const shippingCost = subtotal > shippingThreshold ? 0 : 15;

    // 3. Tax Calculation
    // Simple 10% tax on taxable amount (subtotal - discount)
    const taxRate = 0.1;
    const taxable = Math.max(0, subtotal - discount);
    const tax = Math.round(taxable * taxRate * 100) / 100;

    // 4. Total
    const totalAmount = taxable + tax + shippingCost;

    const order = await Order.create({
      user: userId || null,
      guestEmail: !userId ? orderData.guestEmail : null,
      items: orderItems,
      shippingAddress,
      paymentMethod,
      subtotal,
      discount,
      tax,
      shippingCost,
      totalAmount,
    });

    return order;
  }

  async getUserOrders(userId) {
    const orders = await Order.find({ user: userId })
      .populate("items.product", "name image")
      .sort({ createdAt: -1 });
    return orders;
  }

  async getOrderById(orderId, userId) {
    const order = await Order.findById(orderId).populate(
      "items.product",
      "name image"
    );

    if (!order) {
      throw new Error("Order not found");
    }

    // If order has a user, check authorization
    if (order.user) {
      if (!userId) {
        throw new Error("Not authorized to view this order");
      }
      if (order.user.toString() !== userId.toString()) {
        throw new Error("Not authorized to view this order");
      }
    }
    // If order is a guest order (no user), allow viewing by order ID
    // This allows guests to view their order confirmation page

    return order;
  }

  async getAllOrders() {
    const orders = await Order.find({})
      .populate("user", "name email")
      .populate("items.product", "name image")
      .sort({ createdAt: -1 });
    return orders;
  }

  async updateOrderStatus(orderId, status) {
    const order = await Order.findById(orderId);

    if (!order) {
      throw new Error("Order not found");
    }

    const previousStatus = order.status;
    order.status = status;

    if (status === "delivered") {
      order.isDelivered = true;
      order.deliveredAt = Date.now();
    }

    // If cancelling from a non-cancelled state, restore stock
    if (status === "cancelled" && previousStatus !== "cancelled") {
      for (const item of order.items) {
        const product = await Product.findById(item.product);
        if (!product) continue;
        product.stock += item.quantity;
        product.sold = Math.max(0, (product.sold || 0) - item.quantity);
        await product.save();
      }
    }

    await order.save();
    return order;
  }

  async getAnalytics() {
    const totalOrders = await Order.countDocuments();
    const totalProductsSold = await Order.aggregate([
      { $unwind: "$items" },
      { $group: { _id: null, totalSold: { $sum: "$items.quantity" } } },
    ]);

    const totalRevenue = await Order.aggregate([
      { $group: { _id: null, revenue: { $sum: "$totalAmount" } } },
    ]);

    return {
      totalOrders,
      totalProductsSold: totalProductsSold[0]?.totalSold || 0,
      totalRevenue: totalRevenue[0]?.revenue || 0,
    };
  }

  async validateCoupon(couponCode, subtotal) {
    const coupon = await couponService.getCouponByCode(couponCode);

    if (!coupon) {
      throw new Error("Invalid coupon code");
    }

    if (coupon.expiryDate < Date.now()) {
      throw new Error("Coupon has expired");
    }

    // Check minimum purchase amount if applicable
    if (coupon.minPurchaseAmount && subtotal < coupon.minPurchaseAmount) {
      throw new Error(
        `Minimum purchase amount of $${coupon.minPurchaseAmount} required`
      );
    }

    const discountAmount = (subtotal * coupon.discountPercentage) / 100;

    return {
      valid: true,
      discountAmount,
      discountPercentage: coupon.discountPercentage,
      couponId: coupon._id,
    };
  }
}

module.exports = new OrderService();
