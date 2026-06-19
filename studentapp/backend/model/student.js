const mongoose = require('mongoose')


const schema=mongoose.Schema({
    name:String,
    age:Number,
    dept:String,
    mark:Number
})


const StuModel=mongoose.model("studentmangalam",schema)
module.exports=StuModel
