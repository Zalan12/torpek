const express=require('express');
const router=express.Router();
const ejs=require('ejs');
const db=require('./db');

router.get('/', (req,res)=>{

    db.query('SELECT * FROM torpek', (err,results)=>{

        ejs.renderFile('./views/index.ejs',{results},(err,html)=>{
            if(err){console.log(err)}
            res.send(html);
        })
    })

});

module.exports=router;