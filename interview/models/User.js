const mongoose=require('mongoose')

const userSchema=new mongoose.Schema({
   userid:String,
   username:String,
   rollno:String,
   graduationyear:Number,
   verificationstatus:String
})
module.exports=mongoose.model('User',userSchema)