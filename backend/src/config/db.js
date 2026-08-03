import mongoose from "mongoose";
let  dbConnection=false;
export const connectDB = async ()=>{
   if(dbConnection) return;

    try{
       const conn=await mongoose.connect(process.env.MONGO_URI);
       dbConnection=!!conn.connections[0].readyState;  
       console.log("MONGODB CONNECTED");
    } catch(error){
       console.error("MONGODB CONNECTION FAILED", error);
       process.exit(1);
    }
}