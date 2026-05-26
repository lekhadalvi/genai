const express = require("express")
const app = express()
const cors = require("cors")

app.use(cors({
    origin:true,

}))
app.use(express.json())


app.listen(3000,()=>{

})