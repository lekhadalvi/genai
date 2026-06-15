const express = require('express')
const app = express()
const cors = require('cors')

const cookieParser = require("cookie-parser");
const authRouter = require('./routes/auth.routes')

const interviewRouter = require('./routes/interview.routes')
app.use(cors({
    origin:true,
    credentials:true
}))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser());

app.use("/auth/api",authRouter)
app.use("/auth/api/interview",interviewRouter)


module.exports = app