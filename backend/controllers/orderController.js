const orderService = require("../services/orderService");

const createOrder = async (req, res, next) => {
  try {
    const userId = req.user ? req.user._id : null;
    const order = await orderService.createOrder(userId, req.body);
    res.status(201).json(order);
  } catch (error) {
    res.status(400);
    next(error);
  }
};

const getUserOrders = async (req, res, next) => {
  try {
    const orders = await orderService.getUserOrders(req.user._id);
    res.json(orders);
  } catch (error) {
    next(error);
  }
};

const getOrderById = async (req, res, next) => {
  try {
    const userId = req.user ? req.user._id : null;
    const order = await orderService.getOrderById(req.params.id, userId);
    res.json(order);
  } catch (error) {
    res.status(404);
    next(error);
  }
};

const getAllOrders = async (req, res, next) => {
  try {
    const orders = await orderService.getAllOrders();
    res.json(orders);
  } catch (error) {
    next(error);
  }
};

const updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const order = await orderService.updateOrderStatus(req.params.id, status);
    res.json(order);
  } catch (error) {
    res.status(404);
    next(error);
  }
};

const validateCoupon = async (req, res, next) => {
  try {
    const { couponCode, subtotal } = req.body;
    const result = await orderService.validateCoupon(couponCode, subtotal);
    res.json(result);
  } catch (error) {
    res.status(400);
    next(error);
  }
};

const getAnalytics = async (req, res, next) => {
  try {
    const analytics = await orderService.getAnalytics();
    res.json(analytics);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createOrder,
  getUserOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
  validateCoupon,
  getAnalytics,
};
