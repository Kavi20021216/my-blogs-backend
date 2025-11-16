// routes/blogRouter.js
import express from "express";
import {
  createBlog,
  getBlogs,
  getBlogById,
  getBlogByBlogId,
  updateBlog,
  deleteBlog,
  likeBlog,
  dislikeBlog,
} from "../controllers/blogController.js";

const blogRouter = express.Router();

// Create blog (admin)
blogRouter.post("/", createBlog);

// Get all blogs (optionally filter by category ?category=Cyber%20Security)
blogRouter.get("/", getBlogs);

// Get single blog by Mongo _id
blogRouter.get("/:id", getBlogById);

// Get single blog by manual blogId (e.g. BLOG001)
blogRouter.get("/code/:blogId", getBlogByBlogId);

// Update blog (admin)
blogRouter.put("/:id", updateBlog);

// Delete blog (admin)
blogRouter.delete("/:id", deleteBlog);

// Like / Dislike (client)
blogRouter.post("/:id/like", likeBlog);
blogRouter.post("/:id/dislike", dislikeBlog);

export default blogRouter;
