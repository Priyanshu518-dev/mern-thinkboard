import mongoose from "mongoose"
export const connectDB =async ()=>{
    try{
     await mongoose.connect(process.env.MONGO_URI);  
     console.log("MONGOBD CONNECTED SUCCESSFULLY")
    }catch (error){
       console.error("Error connecting to MONGODB",error)
    }
}
//mongodb+srv://priyanshu116670_db_user:qGzzCLAqNFvzElcc@thinkboard.pz4dvju.mongodb.net/?appName=thinkboard    