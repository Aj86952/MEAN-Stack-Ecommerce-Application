import { Category } from "../database/category.js";

async function addCategory(data) {
  console.log("addCategory data", data);
  
  const category = new Category({
    name: data.name,
  });
  await category.save();
  return category.toObject();
}

async function updateCategory(id, data) {
  await Category.findByIdAndUpdate({ _id: id }, data);
}

async function getCategories() {
  const categories = await Category.find();
  return categories.map(item => item.toObject());
}

async function getCategoryById(id) {
  const category = await Category.findById(id);
  return category.toObject();
}

async function deleteCategory(id) {
  await Category.findByIdAndDelete(id);
}

export {
  addCategory,
  updateCategory,
  getCategories,
  getCategoryById,
  deleteCategory,
};
