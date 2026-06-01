const connectDB = require("./src/config/database")
const app = require("./src/app")
require('dotenv').config()


connectDB()

app.listen(process.env.PORT,()=>{
    console.log(`server running on ${process.env.PORT}`)
})