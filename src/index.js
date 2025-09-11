import dotenv from 'dotenv'
import express from "express"
import connectDB from "./dbs/index.db.js";

dotenv.config({
    path: './env'
})

connectDB()


/*
(async ()=>{
    try{
      await  mongoose.connect(`${process.env.MONGODB_URL}/${DB_Name}`)
      app.on("error", (error)=>{
        console.log("ERROR: ",error);
        throw error
      })
      app.listen(process.env.PORT, ()=>{
        console.log(`App is listening on port ${process.env.PORT}`)
      })
    } catch(error){
        console.error("Error",error);
        throw error;
    }
})()
*/
