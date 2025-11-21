var express = require('express');
var router = express.Router();

const Uvote = require('../models/Uvote');
/* GET users listing. */

router.get('/',async(req,res)=>res.json(await Uvote.find()));
router.get('/:id',async(req,res)=>res.json(await Uvote.findById(req.params.id)));
router.post('/',async(req,res)=>res.json(await Uvote.create(req.body)));
router.put('/:id', async(req,res)=> res.json( await Uvote.findByIdAndUpdate(req.params.id,req.body)) );
router.delete('/:id', async(req,res)=> res.json( await Uvote.findByIdAndDelete(req.params.id)) );

module.exports = router;
