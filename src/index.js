import dotenv from 'dotenv'
import connectDB from "./dbs/index.db.js";
import { app } from './app.js';

dotenv.config({
    path: './env'
})

connectDB()
.then(()=>{
  app.on("error", (error)=>{
        console.log("ERROR: ",error);
        throw error
      })
  app.listen(process.env.PORT || 8000, ()=>{
    console.log(`Server is running on port: ${process.env.PORT}`)
  })
})
.catch((err)=>{
  console.log("MONGODB connection failed !!!",err)
})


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
