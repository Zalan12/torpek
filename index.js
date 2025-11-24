require('dotenv').config();
const express=require('express');
const app=express();
const port=process.env.PORT || 3000;

//Middlewares
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use('/assets',express.static('assets'));

const routes=require('./modules/torpek');

//Routes
app.use('/', routes);

//Listening
app.listen(port, ()=>{
    console.log(`Server listening on port ${port}`)
})