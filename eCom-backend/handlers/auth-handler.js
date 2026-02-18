import { User } from "../database/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

async function userRegistration(model) {
  const hashedPassword = await bcrypt.hash(model.password, 10);
  const user = new User({
    name: model.name,
    email: model.email,
    password: hashedPassword,
  });
  await user.save();
  return user.toObject();
}

async function userLogin(model) {
  const user = await User.findOne({ email: model.email });
  const isPasswordMatched = await bcrypt.compare(model.password, user.password);
  if (user.email == model.email && isPasswordMatched) {
    const token = jwt.sign(
      {
        id: user._id,
        name: user.name,
        password: user.password,
      },
      "secrete",
      {
        expiresIn: "1h",
      }
    );
    return { user, token };
  } else {
    console.log("User is not Authenticated!");
  }
}

export { userRegistration, userLogin };
