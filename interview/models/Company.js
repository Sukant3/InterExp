const mongoose=require('mongoose')

const companySchema=new mongoose.Schema({
   company_name:String,
   company_id:String,
   location:String,
   roles_offered:String,
   average_package:Number,
   visit_frequency:String



})
module.exports=mongoose.model('Company',companySchema)