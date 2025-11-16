// models/blog.js
import mongoose from "mongoose";

const blogSchema = new mongoose.Schema(
  {
    // Admin-given ID for easy unique identification (e.g. "BLOG001")
    blogId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
    },

    title: {
      type: String,
      required: true,
    },

    content: {
      type: String,
      required: true,
    },

    // Reference to user (admin) who created the blog
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users", // model name in user.js
      required: true,
    },

    image: {
      type: String,
      default:
        "https://img.freepik.com/free-vector/blogging-concept-illustration_114360-788.jpg",
    },

    // Single main category (ICT-related etc.)
    category: {
      type: String,
      required: true,
      // you can change / add more categories as you like
      enum: [
        "Cyber Security",
        "Networking",
        "Programming",
        "Web Development",
        "AI / ML",
        "Cloud Computing",
        "Database",
        "Other",
      ],
      default: "Other",
    },

    // Extra tags if you want more labels
    tags: [
      {
        type: String,
        trim: true,
      },
    ],

    // Like / dislike counts
    likes: {
      type: Number,
      default: 0,
    },
    dislikes: {
      type: Number,
      default: 0,
    },

    // To support like/unlike per user (no multiple likes from same user)
    likedBy: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
      },
    ],
    dislikedBy: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
      },
    ],
  },
  { timestamps: true }
);

const Blog = mongoose.model("blogs", blogSchema);

export default Blog;
