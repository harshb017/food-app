const foodmodel=require("../models/food.model") 

const mediaservice= require("../services/storage.services")


async function createfood(req,res){
    console.log(req.foodpartner)
    res.send("food item created ")

    console.log(req.body)
    console.log(req.file)

const fileupload= await mediaservice.uplaodfile(req.file.buffer,"")

}


module.exports={
    createfood
}