 const model= require("../models/user.model")
 const partnermodel=require('../models/foodpartenermodel')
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

// partner controller
 async function  addpartner(req,res){
    const {name,email,pass}=req.body

    const isemailexist=await partnermodel.findOne({email})
    if(isemailexist){
         return res.status(400).json({
            message:"partner email ia already in use....."
        })
    }

    const hashpass= await bcrypt.hash(pass,10)

    const newpartner=  await partnermodel.create({
        name,email,pass:hashpass
    })

    let token= jwt.sign({
        id:newpartner._id,
    },"harsh")

    res.status(201).json({
        message:"partner added successfully......",
        newpartner:{
            name:newpartner.name,
            email:newpartner.email,
            _id:newpartner._id

        }
    })
 }

 async function loginpartner(req,res){
    const {email,pass}=req.body 

    const ispartnerexist= await partnermodel.findOne({email})
    if(!ispartnerexist){
        return res.status(400).json({
            message:"partner not found in this email"
        })
    }

    const passmatch= await bcrypt.compare(pass,ispartnerexist.pass)
    if(!passmatch){
        return res.status(400).json({
            message:"password is incorrect"
        })
    }

    const token = jwt.sign({
        id:ispartnerexist._id
    },"harsh")

    res.cookie("token",token)
    res.status(201).json({
        message:"partner login successfully.....",
        partner:{
            name:ispartnerexist.name,
            email:ispartnerexist.email,
            _id:ispartnerexist._id
        }

    })
 }
 module.exports={
    adduser,
    loginuser,
    logout,
    addpartner,
    loginpartner
 }