const connectDB = require("./src/config/database")
const app = require("./src/app")
const express = require('express')
require('dotenv').config()

connectDB()
app.use(express.json())
app.listen(process.env.PORT,()=>{
    console.log(`server running on ${process.env.PORT}`)
})