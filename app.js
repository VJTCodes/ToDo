'use stict';

const express = require('express');
var app = express();

app.use(express.static('public'));

app.use('/',express.static('public'));
var router = express.Router();

router.get('/todo',function(req,res){
    res.json({todos:[]});
});

app.use('/api',router);



app.listen(3000,function(){
    console.log("Server is running on port 3000");
})