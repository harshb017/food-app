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
async function getallfood(req,res){
    const fooditems = await foodmodel.find({})
    return res.status(200).json({
        message: "all food items",
        food: fooditems
    })
}


module.exports={
    createfood,
    getallfood
}