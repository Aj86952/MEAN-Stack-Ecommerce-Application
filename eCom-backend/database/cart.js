import mongoose from "mongoose";

const cartSchema = new mongoose.Schema({
  userId: { type: Schema.Types.ObjectId, ref: "users" },
  productId: Array(String),
});

const Cart = mongoose.model("carts", cartSchema);

export { cartSchema };
