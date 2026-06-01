const express = require('express')
const app = express()
const cors = require('cors')
const authRouter = require('./routes/auth.routes')
app.use(cors({
    origin:true
}))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use("/auth/api",authRouter)


module.exports = app