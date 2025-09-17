import express from "express"
import dotenv from "dotenv"
import mongoose from "mongoose"
import noteRoutes from "./routes/note.route.js"
import cors from "cors"

dotenv.config()
const app = express()
const port = process.env.PORT || 4000

//db connection code
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.DB_URL)  
    console.log("DB CONNECTION SUCCESSFULL");   
  } catch (error){
    console.log("ERROR CONNECTING TO DB", error); 
    process.exit(1); 
  }
}

connectDB();

//routing middleware
app.use(express.json())
app.use(cors())
app.use("/api/v1/noteapp", noteRoutes)
app.use(express.json())


app.listen(port, () => {
  console.log(`Server is running on port ${port}`)
})