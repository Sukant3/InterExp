var express=require('express');
const Comround = require('../models/Comround');
var router=express.Router();



router.get('/',async(req,res)=>res.json(await Comround.find()));
router.get('/:id',async(req,res)=>res.json(await Comround.findById(req.params.id)));
router.post('/',async(req,res)=>res.json(await Comround.create(req.body)));
router.put('/:id', async(req,res)=> res.json( await Comround.findByIdAndUpdate(req.params.id,req.body)) );
router.delete('/:id', async(req,res)=> res.json( await Comround.findByIdAndDelete(req.params.id)) );

module.exports = router;