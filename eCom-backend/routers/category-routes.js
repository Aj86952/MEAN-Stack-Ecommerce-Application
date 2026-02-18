import express from "express";
import { Category } from "../database/category.js";
import {
  addCategory,
  updateCategory,
  getCategories,
  getCategoryById,
  deleteCategory,
} from "../handlers/category-handler.js";
const categoryRouter = express.Router();

categoryRouter.post("/", async (req, res) => {
  try {
     console.log("categoryRouter addCategory req", req.body);
    // const category = new Category({
    //   name: req.body.name,
    // });
    // const savedCategory = await category.save();
    await addCategory(req.body);
    res
      .status(201)
      .json({ message: "Record is added successfully!", data: req.body });
  } catch (error) {
    res.status(500).json({ message: "Error saving category", error });
  }
});

categoryRouter.put("/:id", async (req, res) => {
  try {
    // const id = req.params["id"];
    // await Category.findByIdAndUpdate({ _id: id }, req.body);
    updateCategory(req.params["id"], req.body);
    res
      .status(200)
      .json({ message: "Record is updated successfully!", data: req.body });
  } catch (error) {
    res.status(500).json({ message: "Error updating category", error });
  }
});

categoryRouter.get("/", async (req, res) => {
  try {
    // const categories = await Category.find();
    const categories = await getCategories();    
    res
      .status(200)
      .json({ message: "Records received sccessfully!", data: categories });
  } catch (error) {
    res.status(500).json({ message: `Error while fetching records ${error}` });
  }
});

categoryRouter.get("/:id", async (req, res) => {
  try {
    // const categories = await Category.findById(req.params["id"]);
    const categories = await getCategoryById(req.params["id"]);
    res
      .status(200)
      .json({ message: "Records received sccessfully!", data: categories });
  } catch (error) {
    res.status(500).json({ message: `Error while fetching records ${error}` });
  }
});

categoryRouter.delete("/:id", async (req, res) => {
  try {
    // const deletedCategory = await Category.findByIdAndDelete(req.params["id"]);
    const deletedCategory = await deleteCategory(req.params["id"]);
    res
      .status(200)
      .json({ message: "Record deleted sccessfully!", data: deletedCategory });
  } catch (error) {
    res.status(500).json({ message: `Error while deleting record ${error}` });
  }
});

export { categoryRouter };
