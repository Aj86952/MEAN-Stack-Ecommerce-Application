import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import { categoryRouter } from "./routers/category-routes.js";
import { productRouter } from "./routers/product-routes.js";
import { authRoutes } from "./routers/auth-routes.js";
import { verifyToken, isAdmin } from "./middleware/auth-middleware.js";

const app = express();
const port = 3000;

async function connectDb() {
  await mongoose.connect("mongodb://localhost:27017", {
    dbName: "EcomDb",
  });
}
connectDb().catch((err) => {
  console.log("Error while connect DB", err);
});

app.use(express.json());
app.use(cors());
// app.use("/category", verifyToken, isAdmin, categoryRouter);
// app.use("/product", verifyToken, isAdmin, productRouter);
app.use("/category", verifyToken, categoryRouter);
app.use("/product", verifyToken, productRouter);
app.use("/auth", authRoutes);

app.get("/", () => {
  console.log("Server is created!");
});

app.listen(port, () => {
  console.log(`Server is running of port ${port}!`);
});
