const foodmodel=require("../models/foodpartenermodel")
const jwt = require("jsonwebtoken")
const usermodel=require("../models/user.model")


async function authmiddleware(req,res,next) {
    const token = req.cookies.token

    if(!token){
        res.status(401).json({
            message:"Please login First  "
        })
    }

    try {

        const decoded= jwt.verify(token,"harsh")

        const foodpartner= await foodmodel.findById(decoded.id)

        req.foodpartner=foodpartner

        next()
        
    } catch (err) {
        return res.status(401).json({
            message:"invaild token"
        })
        
    }



    
}


async function authusermiddleware(req,res,next){

    const token = req.cookies.token
    if(!token){
        res.status(401).json({
            message:"Please login First  "
        })  
    }
    try {

        const decoded= jwt.verify(token,"harsh")

        const user= await usermodel.findById(decoded.id)

        req.user=user

        next()
        
    } catch (err) {
        return res.status(401).json({
            message:"invaild token"
        })
        
    }
}
module.exports={
    authmiddleware,authusermiddleware
}



