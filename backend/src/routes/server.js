// src/routes/server.js
import express from "express";
import notesRoutes from "./notesRoutes.js"; // <-- same folder, so ./notesRoutes.js
import { connect } from "mongoose";
import { connectDB } from "../config/db.js";
import dotenv from "dotenv"
import rateLimiter from "../middleware/rateLimiter.js";
import cors from 'cors';
dotenv.config();
console.log(process.env.MONGO_URI);
const app = express();


// parse JSON bodies
//middle ware
app.use(express.json());//this middleware will pass json file 
app.use(rateLimiter) 
app.use(cors({
  origin:"http://localhost:5173",
}

));
// app.use((req,res,next)=>{
//    console.log(`Req method is ${req.method}& REq URL is ${req.url}`);
//    next();
// })
// mount your notes routes
app.use("/api/notes", notesRoutes);
app.get("/", (req, res) => res.send("API running"));

const PORT = process.env.PORT || 5001;
connectDB().then(()=>{
app.listen(PORT, () => {
  console.log(`Server started on port: ${PORT}`);
});
})



