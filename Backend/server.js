let app = require("./src/app")
let mongoose=require("mongoose")
mongoose.connect("mongodb://127.0.0.1:27017/db").then(()=>{
    console.log("db is connected.......");
    

})
app.listen(3000,()=>{
    console.log("server.....");
    
})