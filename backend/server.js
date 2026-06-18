const connectDB = require("./src/config/database")
const app = require("./src/app")
require('dotenv').config()
const {
  resume,
  jobDescription,
  selfDescription,
} = require("./src/services/temp");

connectDB()

app.listen(process.env.PORT,()=>{
    console.log(`server running on ${process.env.PORT}`)
})