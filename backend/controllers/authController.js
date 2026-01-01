const authService = require("../services/authService");

const register = async (req, res, next) => {
  try {
    const user = await authService.register(req.body);
    res.status(201).json(user);
  } catch (error) {
    res.status(400);
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await authService.login(email, password);
    res.json(user);
  } catch (error) {
    res.status(401);
    next(error);
  }
};

const getProfile = async (req, res, next) => {
  try {
    const user = await authService.getUserProfile(req.user._id);
    res.json(user);
  } catch (error) {
    next(error);
  }
};

const updateProfile = async (req, res, next) => {
  try {
    const user = await authService.updateProfile(req.user._id, req.body);
    res.json(user);
  } catch (error) {
    res.status(400);
    next(error);
  }
};

// Address book
const addAddress = async (req, res, next) => {
  try {
    const addresses = await authService.addAddress(req.user._id, req.body);
    res.status(201).json(addresses);
  } catch (error) {
    res.status(400);
    next(error);
  }
};

const updateAddress = async (req, res, next) => {
  try {
    const addresses = await authService.updateAddress(
      req.user._id,
      req.params.addressId,
      req.body
    );
    res.json(addresses);
  } catch (error) {
    res.status(400);
    next(error);
  }
};

const deleteAddress = async (req, res, next) => {
  try {
    const addresses = await authService.deleteAddress(
      req.user._id,
      req.params.addressId
    );
    res.json(addresses);
  } catch (error) {
    res.status(400);
    next(error);
  }
};

// Wishlist
const getWishlist = async (req, res, next) => {
  try {
    const wishlist = await authService.getWishlist(req.user._id);
    res.json(wishlist);
  } catch (error) {
    next(error);
  }
};

const addToWishlist = async (req, res, next) => {
  try {
    const wishlist = await authService.addToWishlist(
      req.user._id,
      req.params.productId
    );
    res.json(wishlist);
  } catch (error) {
    res.status(400);
    next(error);
  }
};

const removeFromWishlist = async (req, res, next) => {
  try {
    const wishlist = await authService.removeFromWishlist(
      req.user._id,
      req.params.productId
    );
    res.json(wishlist);
  } catch (error) {
    res.status(400);
    next(error);
  }
};

module.exports = {
  register,
  login,
  getProfile,
  updateProfile,
  addAddress,
  updateAddress,
  deleteAddress,
  getWishlist,
  addToWishlist,
  removeFromWishlist,
};
