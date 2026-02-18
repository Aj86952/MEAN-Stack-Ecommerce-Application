import { Product } from "../database/product.js";

async function addProduct(model) {
  const product = new Product({
    ...model,
  });
  await product.save();
  return product.toObject();
}

async function getProducts() {
  const product = await Product.find();
  return product.map((item) => item.toObject());
}

async function getProductById(id) {
  const product = await Product.findById(id);
  return product.toObject();
}

async function updateProduct(id, model) {
  console.log("updateProduct id, model", id, model);
  await Product.findByIdAndUpdate({ _id: id }, model);
}

async function deleteProduct(id) {
  console.log("deleteProduct id, ", id);
  await Product.findByIdAndDelete(id);
}

export {
  addProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
};
