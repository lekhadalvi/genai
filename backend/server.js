const express = require('express')
const authRouter = require('./src/routes/auth.routes')
const app = express()
const cors = express('cors')

app.use(cors({
    origin:true
}))


app.use('/auth/api',authRouter)

app.use(3000,({

}))