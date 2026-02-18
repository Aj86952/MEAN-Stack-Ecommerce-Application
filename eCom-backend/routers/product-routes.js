import {
  addProduct,
  getProductById,
  getProducts,
  updateProduct,
  deleteProduct,
} from "../handlers/product-handler.js";
import express from "express";
const productRouter = express.Router();

productRouter.post("/", async (req, res) => {
  try {
    const model = req.body;
    await addProduct(model);
    res
      .status(201)
      .json({ message: "Product is successfully added!", data: model });
  } catch (error) {
    res.status(500).json({ message: "Error while adding product", err: error });
  }
});

productRouter.get("/", async (req, res) => {
  try {
    const product = await getProducts();
    res
      .status(200)
      .json({ message: "Products successfully received", data: product });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error while fetching products", err: error });
  }
});

productRouter.get("/:id", async (req, res) => {
  try {
    const product = await getProductById(req.params["id"]);
    res
      .status(200)
      .json({ message: "Product successfully received", data: product });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error while fetching products", err: error });
  }
});

productRouter.put("/:id", async (req, res) => {
  console.log(
    "productRouter put, req.params, req.body",
    req.params.id,
    req.body
  );
  try {
    await updateProduct(req.params["id"], req.body);
    res
      .status(200)
      .json({ message: "Products successfully updated", data: req.body });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error while updating products", err: error });
  }
});

productRouter.delete("/:id", async (req, res) => {
  console.log("productRouter delete, req.params", req.params["id"]);
  try {
    console.log("productRouter delete, req.params", req.params["id"]);
    const product = await deleteProduct(req.params["id"]);
    res
      .status(200)
      .json({ message: "Products successfully deleted", data: product });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error while deleting products", err: error });
  }
});

export { productRouter };
