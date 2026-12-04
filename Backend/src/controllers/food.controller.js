const foodmodel=require("../models/food.model") 

const mediaservice= require("../services/storage.services")

const {v4: uuid}= require("uuid")


async function createfood(req,res){
    console.log(req.foodpartner)

    console.log(req.body)
    console.log(req.file)

const fileupload= await mediaservice.uplaodfile(req.file.buffer,uuid())
console.log(fileupload)



const fooditem = await foodmodel.create({
    name: req.body.name,
    video: fileupload.url,
    desc: req.body.desc,
    foodpartner: req.foodpartner._id
})

return res.status(201).json({
    message: "food item created",
    food: fooditem
})
}


module.exports={
    createfood
}