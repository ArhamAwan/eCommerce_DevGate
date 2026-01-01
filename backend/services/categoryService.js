const Category = require("../models/Category");

class CategoryService {
  async getAllCategories() {
    const categories = await Category.find({ isActive: true }).sort("name");
    return categories;
  }

  async getCategoryById(categoryId) {
    const category = await Category.findById(categoryId);
    if (!category) {
      throw new Error("Category not found");
    }
    return category;
  }

  async createCategory(categoryData) {
    const category = await Category.create(categoryData);
    return category;
  }

  async updateCategory(categoryId, categoryData) {
    const category = await Category.findByIdAndUpdate(
      categoryId,
      categoryData,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!category) {
      throw new Error("Category not found");
    }

    return category;
  }

  async deleteCategory(categoryId) {
    const category = await Category.findByIdAndDelete(categoryId);
    if (!category) {
      throw new Error("Category not found");
    }
    return { message: "Category deleted successfully" };
  }
}

module.exports = new CategoryService();

