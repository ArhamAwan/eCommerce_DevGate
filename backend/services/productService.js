const Product = require("../models/Product");

class ProductService {
  async getAllProducts(query = {}) {
    const {
      category,
      minPrice,
      maxPrice,
      search,
      minRating,
      inStock,
      sort,
      page = 1,
      limit = 10, // Default limit
    } = query;

    let filter = { isActive: true };

    if (category) {
      filter.category = category;
    }

    // Price Filter
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    // Search
    if (search) {
      filter.$text = { $search: search };
    }

    // Rating Filter
    if (minRating) {
      filter.rating = { $gte: Number(minRating) };
    }

    // Availability Filter
    if (inStock === "true") {
      filter.$or = [{ stock: { $gt: 0 } }, { "variants.stock": { $gt: 0 } }];
    }

    // Sorting
    let sortOption = { createdAt: -1 }; // default: new arrivals
    if (sort === "priceAsc") sortOption = { price: 1 };
    if (sort === "priceDesc") sortOption = { price: -1 };
    if (sort === "rating") sortOption = { rating: -1, numReviews: -1 };
    if (sort === "popularity") sortOption = { sold: -1 }; // Popularity sort

    // Pagination Logic
    const pageNum = Number(page) || 1;
    const limitNum = Number(limit) || 10;
    const skip = (pageNum - 1) * limitNum;

    const count = await Product.countDocuments(filter);
    const products = await Product.find(filter)
      .sort(sortOption)
      .limit(limitNum)
      .skip(skip);

    return {
      products,
      page: pageNum,
      pages: Math.ceil(count / limitNum),
      total: count,
    };
  }

  async getProductById(productId) {
    const product = await Product.findById(productId);
    if (!product) {
      throw new Error("Product not found");
    }
    return product;
  }

  async createProduct(productData) {
    // If images array is provided but main image is not, use the first one
    if (
      productData.images &&
      productData.images.length > 0 &&
      !productData.image
    ) {
      productData.image = productData.images[0];
    }
    const product = await Product.create(productData);
    return product;
  }

  async updateProduct(productId, productData) {
    // If images array is provided but main image is not, use the first one
    if (
      productData.images &&
      productData.images.length > 0 &&
      !productData.image
    ) {
      productData.image = productData.images[0];
    }
    const product = await Product.findByIdAndUpdate(productId, productData, {
      new: true,
      runValidators: true,
    });

    if (!product) {
      throw new Error("Product not found");
    }

    return product;
  }

  async deleteProduct(productId) {
    const product = await Product.findByIdAndDelete(productId);
    if (!product) {
      throw new Error("Product not found");
    }
    return { message: "Product deleted successfully" };
  }

  async createProductReview(productId, userId, userName, reviewData) {
    const { rating, comment } = reviewData;
    const product = await Product.findById(productId);

    if (!product) {
      throw new Error("Product not found");
    }

    // Check if user already reviewed
    const alreadyReviewed = product.reviews.find(
      (r) => r.user.toString() === userId.toString()
    );

    if (alreadyReviewed) {
      throw new Error("Product already reviewed");
    }

    const review = {
      name: userName,
      rating: Number(rating),
      comment,
      user: userId,
    };

    product.reviews.push(review);

    // Recalculate totals
    product.numReviews = product.reviews.length;
    product.rating =
      product.reviews.reduce((acc, item) => item.rating + acc, 0) /
      product.reviews.length;

    await product.save();
    return { message: "Review added" };
  }
}

module.exports = new ProductService();
