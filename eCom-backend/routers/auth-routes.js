import { userRegistration, userLogin } from "../handlers/auth-handler.js";
import express from "express";
const authRoutes = express.Router();

authRoutes.post("/register", async (req, res) => {
  try {
    await userRegistration(req.body);
    res
      .status(200)
      .json({ message: "User is successfully created!", data: req.body });
  } catch (error) {
    res.status(400).json({ message: "Failed to create user!", err: error });
  }
});

authRoutes.post("/login", async (req, res) => {
  try {
    const model = req.body;
    if (model.email && model.password) {
      const result = await userLogin(model);
      if (result) {
        res.status(200).json({ message: "User is successfully logged in!", data: result });
      } else {
        res.status(400).json({ error: "Email or Password is incorrect!" });
      }
    }else{
        res.send("Please provide email and password!")
    }
  } catch (error) {
    res.status(400).json({ message: "Failed to logged in!", err: error });
  }
});

export { authRoutes };
