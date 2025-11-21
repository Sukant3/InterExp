var express=require('express');
const Intexp = require('../models/Intexp');
var router=express.Router();



router.get('/',async(req,res)=>res.json(await Intexp.find()));
router.get('/:id',async(req,res)=>res.json(await Intexp.findById(req.params.id)));
router.post('/',async(req,res)=>res.json(await Intexp.create(req.body)));
router.put('/:id', async(req,res)=> res.json( await Intexp.findByIdAndUpdate(req.params.id,req.body)) );
router.delete('/:id', async(req,res)=> res.json( await Intexp.findByIdAndDelete(req.params.id)) );

module.exports = router;