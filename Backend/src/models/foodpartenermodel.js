const mongoose = require('mongoose')

const foodpartnerschema = new mongoose.Schema({
    name: {
        type: String,
        require: true,
    }, 
    email: {
        type: String,
        require: true,
    }, 
    pass: {
        type: String,
      
    },

})

let partnermodel= mongoose.model("foodpartner",foodpartnerschema)

module.exports=partnermodel