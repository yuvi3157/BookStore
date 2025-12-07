import express from "express"
import dotenv from "dotenv"
import mongoose from "mongoose";

import bookRoute from "./route/book.route.js";

import cors from "cors";






dotenv.config();
const app = express();
const PORT=process.env.PORT ||4000
const uri=process.env.MongoDBURI;
app.use(cors());

//connect to mongodb locally


// try {
//   mongoose.connect(uri,{
//     useNewUrlParser:true,
//     useUnifiedTopology:true
//   });
//   console.log("connected to mongodb");
  
// } catch (error) {
//   console.log("Error",error)
  
// }

mongoose
  .connect(uri)
  .then(() => console.log("Connected to MongoDB"))
  .catch((error) => console.log("MongoDB connection error:", error));



  //creating/defining  route 

  app.use("/book",bookRoute);


 



app.listen(PORT, () => {
  console.log(`Example app listening on the  port ${PORT}`)
})
