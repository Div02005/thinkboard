import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import notesRoutes from "./src/routes/notesRoutes.js";
import { connectDB } from "./src/config/db.js";
import rateLimiter from "./src/middleware/rateLimiter.js";

dotenv.config()

const app=express();
const port=process.env.PORT || 5001;

//middleware
app.use(cors({
  origin: 'http://localhost:5173', // Replace with your frontend URL
}));
app.use(express.json());
app.use(rateLimiter);


app.use("/api/notes",notesRoutes);

connectDB().then(()=>{
  app.listen(port,()=>{
  console.log(`Server is running on port ${port}`);
  });
});


//mongodb+srv://divgupta02005_db_user:6kQIEHqRzzDdUByk@cluster0.zxcwnmg.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0