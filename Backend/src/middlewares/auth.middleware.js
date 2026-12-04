const foodmodel=require("../models/foodpartenermodel")
const jwt = require("jsonwebtoken")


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

module.exports={
    authmiddleware
}



