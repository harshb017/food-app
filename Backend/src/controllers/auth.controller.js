 const model= require("../models/user.model")
const bcrypt= require("bcryptjs")
const jwt = require("jsonwebtoken")

 async function adduser(req,res){
    const {name,email,pass}= req.body

    let userexist=await model.findOne({email})
    if(userexist){
         return res.status(400).json({
            message:"user already exists"

         })

    }

    const hashpass= await bcrypt.hash(pass,10)

    const user = await model.create({
        name,
        email,
        pass:hashpass
    })
    const token = jwt.sign({
        id:user._id,
    },"harsh")
    res.cookie("token",token)
    res.status(201).json({
        message:"user added successfully....",
        user:{
            _id:user._id,
            email:user.email,
            name:user.name
        }
    })





 }

 async function loginuser(req,res){
    const{email,pass}=req.body 

    const user = await model.findOne({email})
    if(!user){
        res.status(400).json({
            message:"user not found in this mail "
        })
    }
    const passcorrect = await bcrypt.compare(pass,user.pass)
    if(!passcorrect){
        res.status(400).json({
            message:"password is incorrect "
        })
    }

    const token = jwt.sign({
        id:user._id,
    },"harsh")
    res.cookie("token",token)
    res.status(201).json({
        message:"user login successfully........",
        user:{
            _id:user._id,
            email:user.email,
            name:user.name
        }
    })


 }

 async function logout(req,res){
    res.clearCookie("token");
    res.status(200).json({
        message:"user logged out successfully......."
    })

 }

 module.exports={
    adduser,
    loginuser,
    logout
 }