require('dotenv').config();
const express=require('express');
var session=require('express-session');
const app=express();
const port=process.env.PORT || 3000;

//Middlewares
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use('/assets',express.static('assets'));
app.use(session({
    secret:process.env.SESSION_SECRET
}));

const routes=require('./modules/torpek');

//Routes
app.use('/', routes);

//Listening
app.listen(port, ()=>{
    console.log(`Server listening on port ${port}`)
})