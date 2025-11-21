var express=require('express')
var router=express.Router();
const Company=require('../models/Company');


router.get('/',async(req,res)=>res.json(await Company.find()));
router.get('/:id',async(req,res)=>res.json(await Company.findById(req.params.id)));
router.post('/',async(req,res)=>res.json(await Company.create(req.body)));
router.put('/:id', async(req,res)=> res.json( await Company.findByIdAndUpdate(req.params.id,req.body)) );
router.delete('/:id', async(req,res)=> res.json( await Company.findByIdAndDelete(req.params.id)) );

module.exports = router;