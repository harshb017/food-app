let express=require("express")
const cookie= require("cookie-parser")
const cors = require("cors")
const route=require('./routes/auth.routes')
const foodroute=require("./routes/food.routes")


let app = express()
app.use(cors({
    origin:"http://localhost:5173",
    credentials: true
}))
app.use(express.json())
app.use(cookie())



app.get('/',(req,res)=>{
    res.send("heyyy")

})
app.use('/api/auth',route)
app.use('/api/auth',foodroute)


module.exports=app