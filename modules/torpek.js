const express=require('express');
const router=express.Router();
const ejs=require('ejs');
const db=require('./db');
const session = require('express-session');

router.get('/', (req,res)=>{
    db.query('SELECT * FROM torpek', (err,results)=>{
        if(err){
            console.log(err);
            res.send(err);
        }
        ejs.renderFile('./views/index.ejs',{results},(err,html)=>{
            if(err){
                console.log(err);
                return;
            }
            res.send(html);
        })
    })

});

router.get('/new',(req,res)=>{
    ejs.renderFile('./views/torpek-new.ejs',{session:req.session},(err,html)=>{
        if(err){
            console.log(err);
            return;
        }
        req.session.error='';
        res.send(html);
    })
})

router.post('/new', (req,res)=>{
    let{nev,klan,nem,suly,magassag}=req.body;

    if(nev=='' || klan=='' || Number(suly)=='' || Number(magassag)==0)
        {
            req.session.error="Nem adtál meg minden adatot!";
            req.session.severity='danger';
            return res.redirect('/new');
        }
        db.query('INSERT INTO torpek (nev,klan,nem,suly,magassag) VALUES (?,?,?,?,?)',[nev,klan,nem,suly,magassag],(err,results)=>{
            if(err)
                {
                    req.session.error='Hiba történt a mentés során!';
                    req.session.severity='danger';
                    return res.redirect('/new');
                }
                res.redirect('/');
        })
        
    
})
//torpe modositas FORM
router.get('/edit/:id', (req,res)=>{

    db.query('SELECT * FROM torpek WHERE id=?',[req.params.id], (err,html)=>{
        if(err)
            {
                req.session.error="Hiba az adatok lekérésekor!";
                req.session.severity='danger';
                return res.redirect('/edit/'+req.params.id)
            }
    })

    ejs.renderFile('./views/torpek-edit.ejs',{id:req.params.id , session:req.session , data:results},(err,html)=>{
        if(err){
            console.log(err);
            return;
        }
        req.session.error='';
        res.send(html);
    })
})

router.post('/edit/:id',(req,res)=>{
    let id=req.params.id;
    let{nev,klan,nem,suly,magassag}=req.body;

    if(nev=='' || klan=='' || Number(suly)=='' || Number(magassag)==0)
        {
            req.session.error="Nem adtál meg minden adatot!";
            req.session.severity='danger';
            return res.redirect('/edit/'+id);
        }
        db.query('UPDATE torpek SET nev=?, klan=?, nem=?, suly=?, magassag=? WHERE id=?',[nev,klan,nem,suly,magassag,id],(err,results)=>{
            if(err)
                {
                    req.session.error='Hiba történt a mentés során!';
                    req.session.severity='danger';
                    return res.redirect('/new');
                }
                res.redirect('/');
        })


});

//torles FORM
router.get('/delete/:id',(req,res)=>{
    ejs.renderFile('./views/torpek-delete.ejs',{id:req.params.id, session:req.session},(err,html)=>{
        if(err){
            console.log(err);
            return;
        }
        req.session.error='';
        res.send(html);
    })
})
//Torpe torles
router.post('/delete/:id',(req,res)=>{
    let id=req.params.id;
    db.query('DELETE FROM torpek WHERE id=?',[id],(err,results)=>{
        if(err)
            {
                req.session.error='Hiba történt a törlés során!';
                req.session.severity='danger';
                return res.redirect('/new');
            }
            res.redirect('/');
    })
})

module.exports=router;