import mongoose from "mongoose";

const wistListSchema = new mongoose.Schema({
  userId: { type: Schema.Types.ObjectId, ref: "users" },
  productId: Array(String),
});

const WishList = mongoose.model("wishlists", wistListSchema);

export { WishList };
