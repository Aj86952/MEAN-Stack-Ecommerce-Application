import { mongoose, Schema } from "mongoose";

const productSchema = new mongoose.Schema({
  name: String,
  shortDescription: String,
  longDescription: String,
  purchasePrice: Number,
  sellingPrice: Number,
  categoryId: { type: Schema.Types.ObjectId, ref: "categories" },
  // categoryId: { type: mongoose.Types.ObjectId, ref: "categories" },
});

const Product = mongoose.model("products", productSchema);

export { Product };

//  categoryId:{type:mongoose.Types.ObjectId, ref:'categories'}
