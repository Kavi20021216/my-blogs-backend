import express from "express";
import {
  createUser,
  getUser,
  loginUser,
  updateUser,
  deleteUser,
} from "../controllers/userController.js";

const userRouter = express.Router();

userRouter.post("/", createUser);          
userRouter.get("/", getUser);             
userRouter.post("/login", loginUser);     


userRouter.put("/:email", updateUser);
userRouter.delete("/:email", deleteUser);

export default userRouter;
