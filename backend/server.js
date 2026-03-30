
require("dotenv").config()//isse .env ki values access kar sakte ho
const app=require("./src/app")
const connectDB = require("./src/db/db")

connectDB();

app.listen(3000,()=>{
    console.log("server is running on port 3000")
})