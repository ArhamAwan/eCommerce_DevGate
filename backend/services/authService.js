const bcrypt = require("bcryptjs");
const User = require("../models/User");
const { generateToken } = require("../utils/token");
const { validateEmail, validatePassword } = require("../utils/validation");

class AuthService {
  async register(userData) {
    const { name, email, password } = userData;

    // Validate input
    if (!validateEmail(email)) {
      throw new Error("Invalid email format");
    }

    if (!validatePassword(password)) {
      throw new Error("Password must be at least 6 characters");
    }

    // Check if user exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      throw new Error("User already exists");
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    return {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
    };
  }

  async login(email, password) {
    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      throw new Error("Invalid credentials");
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new Error("Invalid credentials");
    }

    return {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
    };
  }

  async getUserProfile(userId) {
    const user = await User.findById(userId)
      .select("-password")
      .populate("wishlist", "name price image");
    if (!user) {
      throw new Error("User not found");
    }
    return user;
  }

  async updateProfile(userId, data) {
    const user = await User.findById(userId);
    if (!user) throw new Error("User not found");

    if (data.name) user.name = data.name;
    if (data.email && data.email !== user.email) {
      if (!validateEmail(data.email)) throw new Error("Invalid email");
      const exists = await User.findOne({ email: data.email });
      if (exists) throw new Error("Email already in use");
      user.email = data.email;
    }

    await user.save();
    return {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    };
  }

  // Address book
  async addAddress(userId, address) {
    const user = await User.findById(userId);
    if (!user) throw new Error("User not found");
    if (!user.addresses) user.addresses = [];
    if (address.isDefault) {
      user.addresses.forEach((a) => (a.isDefault = false));
    }
    user.addresses.push(address);
    await user.save();
    return user.addresses;
  }

  async updateAddress(userId, addressId, address) {
    const user = await User.findById(userId);
    if (!user) throw new Error("User not found");
    const addr = user.addresses.id(addressId);
    if (!addr) throw new Error("Address not found");
    if (address.isDefault) {
      user.addresses.forEach((a) => (a.isDefault = false));
    }
    Object.assign(addr, address);
    await user.save();
    return user.addresses;
  }

  async deleteAddress(userId, addressId) {
    const user = await User.findById(userId);
    if (!user) throw new Error("User not found");
    const addr = user.addresses.id(addressId);
    if (!addr) throw new Error("Address not found");
    addr.deleteOne();
    await user.save();
    return user.addresses;
  }

  // Wishlist
  async addToWishlist(userId, productId) {
    const user = await User.findById(userId);
    if (!user) throw new Error("User not found");
    if (!user.wishlist) user.wishlist = [];
    if (!user.wishlist.some((id) => id.toString() === productId)) {
      user.wishlist.push(productId);
      await user.save();
    }
    return user.wishlist;
  }

  async removeFromWishlist(userId, productId) {
    const user = await User.findById(userId);
    if (!user) throw new Error("User not found");
    user.wishlist = user.wishlist.filter((id) => id.toString() !== productId);
    await user.save();
    return user.wishlist;
  }

  async getWishlist(userId) {
    const user = await User.findById(userId).populate(
      "wishlist",
      "name price image stock rating numReviews"
    );
    if (!user) throw new Error("User not found");
    return user.wishlist;
  }
}

module.exports = new AuthService();
