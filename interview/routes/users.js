var express = require('express');
var router = express.Router();
const User = require('../models/User');
/* GET users listing. */

router.get('/',async(req,res)=>res.json(await User.find()));
router.get('/:id',async(req,res)=>res.json(await User.findById(req.params.id)));
router.post('/',async(req,res)=>res.json(await User.create(req.body)));
router.put('/:id', async(req,res)=> res.json( await User.findByIdAndUpdate(req.params.id,req.body)) );
router.delete('/:id', async(req,res)=> res.json( await User.findByIdAndDelete(req.params.id)) );

module.exports = router;
