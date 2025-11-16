// controllers/userController.js
import User from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

// Register / Sign up
export function createUser(req, res) {
  const passwordHash = bcrypt.hashSync(req.body.password, 10);

  const userData = {
    firstName: req.body.firstName,
    lastName: req.body.lastName,
    email: req.body.email,
    password: passwordHash,
  };

  const user = new User(userData);

  user
    .save()
    .then(() => {
      res.json({
        message: "User created successfully",
      });
    })
    .catch(() => {
      res.status(500).json({
        message: "Failed to create user",
      });
    });
}

// Login
export function loginUser(req, res) {
  const email = req.body.email;
  const password = req.body.password;

  User.findOne({ email: email }).then((user) => {
    if (user == null) {
      res.status(404).json({
        message: "User not found",
      });
    } else {
      const isPasswordCorrect = bcrypt.compareSync(password, user.password);
      if (isPasswordCorrect) {
        const token = jwt.sign(
          {
            _id: user._id,
            email: user.email,
            firstName: user.firstName,
            lastName: user.lastName,
            role: user.role,
            isBlocked: user.isBlocked,
            isEmailVerified: user.isEmailVerified,
            image: user.image,
          },
          process.env.JWT_SECRET
        );

        res.json({
          token: token,
          message: "Login successful",
          role: user.role,
        });
      } else {
        res.status(403).json({
          message: "Incorrect password",
        });
      }
    }
  });
}

// Get current user (from JWT middleware)
export function getUser(req, res) {
  if (req.user == null) {
    res.status(404).json({
      message: "User not found",
    });
  } else {
    res.json(req.user);
  }
}

// Helper: check if user is admin (can be used in other controllers)
export function isAdmin(req) {
  if (req.user == null) {
    return false;
  }

  if (req.user.role === "admin") {
    return true;
  } else {
    return false;
  }
}

// ✅ Update user by email (admin or use as you like)
export async function updateUser(req, res) {
  const email = req.params.email;
  const data = req.body;

  try {
    const updatedUser = await User.findOneAndUpdate({ email }, data, {
      new: true,
    });

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "User updated successfully" });
  } catch (error) {
    console.error("Error updating user:", error);
    res.status(500).json({ message: "Failed to update user" });
  }
}

// ✅ Delete user by email (admin only)
export async function deleteUser(req, res) {
  if (req.user == null) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  if (!isAdmin(req)) {
    return res
      .status(403)
      .json({ message: "Access denied. Admins only." });
  }

  const email = req.params.email;

  try {
    const result = await User.deleteOne({ email: email });

    if (result.deletedCount === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "User deleted" });
  } catch (error) {
    console.error("Error deleting user:", error);
    res.status(500).json({ message: "Failed to delete user" });
  }
}
