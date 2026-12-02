const express= require("express")
const usercontroller=require('../controllers/auth.controller')

const router = express.Router()


router.post("/user/adduser",usercontroller.adduser)
router.post('/user/login',usercontroller.loginuser)
router.get('/user/logout',usercontroller.logout)


module.exports=router