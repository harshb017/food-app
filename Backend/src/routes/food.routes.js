const express = require("express")
const router = express.Router()
const foodcontroller = require("../controllers/food.controller")
const multer = require("multer")

const foodmiddileware = require("../middlewares/auth.middleware")

const upload = multer({
    storage: multer.memoryStorage()
})


router.post("/", foodmiddileware.authmiddleware, upload.single("video"), foodcontroller.createfood)

router.get("/", foodmiddileware.authusermiddleware, foodcontroller.getallfood)


module.exports = router