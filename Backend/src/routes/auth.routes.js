const express= require("express")
const usercontroller=require('../controllers/auth.controller')

const router = express.Router()


router.post("/user/adduser",usercontroller.adduser)
router.post('/user/login',usercontroller.loginuser)
router.get('/user/logout',usercontroller.logout)


// food partner routes



router.post("/partner/add",usercontroller.addpartner)
router.post("/partner/login",usercontroller.loginpartner)



module.exports=router