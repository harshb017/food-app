const mongoose= require('mongoose')


let userSchema= new mongoose.Schema({
name:{
    type:String,
    required:true
},
email:{
    type:String,
    required:true,
    unique:true
},
pass:{
    type:String,
}
},
{
timestamps:true
})

let model= mongoose.model("user",userSchema)


module.exports=model