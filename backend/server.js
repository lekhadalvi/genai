const express = require('express')
const app = express()
const cors = require('cors')
const authRouter = require('./src/routes/authroutes')

app.use(cors({
    origin : true
}))
app.use(express.json())
app.use("/auth/api",authRouter)
app.listen(3000,({
   
    
}))