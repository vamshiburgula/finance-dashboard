import dotenv from "dotenv";
import app from "./app.js";
import connectDB from "./db/db.js";

 dotenv.config({
   path: "./.env",
 });

const port = process.env.PORT || 5500;

connectDB()
 .then(()=>{
  app.listen(port, () => {
  console.log(`Server is up and Running on http://localhost:${port} `);
});

 }).catch((err)=>{
  console.error("MongoDB Connection Error", err);
  process.exit(1);
 })
 