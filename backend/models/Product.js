const mongoose = require("mongoose");

// Simple variant schema for size/color with separate stock
const variantSchema = new mongoose.Schema(
  {
    name: { type: String, required: true }, // e.g. "16GB / 512GB - Silver"
    size: { type: String }, // optional dimension
    color: { type: String },
    price: { type: Number, required: true },
    stock: { type: Number, default: 0, min: 0 },
  },
  { _id: true }
);

const reviewSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    rating: { type: Number, required: true },
    comment: { type: String, required: true },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },
  },
  {
    timestamps: true,
  }
);

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
    },
    brand: {
      type: String,
      required: [true, "Brand is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
    },
    image: {
      // simple single image URL used by existing services
      type: String,
      default: "",
    },
    images: [String], // Array of image URLs for gallery
    // base price when no variant is chosen
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    // simple discount amount (for now, no coupons tied here)
    discount: {
      type: Number,
      default: 0,
      min: 0,
    },
    stock: {
      type: Number,
      default: 0,
      min: 0,
    },
    sold: {
      type: Number,
      default: 0,
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
    },
    variants: [variantSchema],
    reviews: [reviewSchema],
    // ratings
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    numReviews: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    tags: [String],
  },
  {
    timestamps: true,
  }
);

// Virtual: whether any stock is available (base or variants)
productSchema.virtual("inStock").get(function () {
  if (this.variants && this.variants.length > 0) {
    return this.variants.some((v) => v.stock > 0);
  }
  return this.stock > 0;
});

// Full‑text index for search
productSchema.index({
  name: "text",
  brand: "text",
  description: "text",
  tags: "text",
});

module.exports = mongoose.model("Product", productSchema);
