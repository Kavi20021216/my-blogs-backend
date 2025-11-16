import express from "express";
import mongoose from "mongoose";
import bodyParser from "body-parser";
import userRouter from "./routers/userRouter.js";
//import blogRouter from "./routers/blogRouter.js";  // ✅ new
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();

app.use(bodyParser.json());
app.use(cors());


app.use((req, res, next) => {
    const value = req.header("Authorization");

    if (value != null) {
        const token = value.replace("Bearer ", "");

        jwt.verify(
            token,
            process.env.JWT_SECRET,
            (err, decoded) => {
                if (err || !decoded) {
                    return res.status(403).json({
                        message: "Unauthorized",
                    });
                } else {
                    
                    req.user = decoded;
                    next();
                }
            }
        );
    } else {
       
        next();
    }
});

const connectionString = process.env.MONGO_URI;

mongoose
    .connect(connectionString)
    .then(() => {
        console.log("Connected to database");
    })
    .catch((err) => {
        console.log("Failed to connect to the database");
        console.error(err);
    });


app.use("/api/users", userRouter);
//app.use("/api/blogs", blogRouter);   

app.listen(5000, 
   ()=>{
       console.log("server started")
   }
)