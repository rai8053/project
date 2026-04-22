const express = require('express');
const app = express();

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.get("/", (req,res)=>{
    res.render("index") 
});
app.get("/profile/:username", (req,res)=>{
    res.send(`Welcome, ${req.params.username}`)
})

app.get("/author/:name/:age", (req,res)=>{
    res.send(`Hey, ${req.params.name} of age ${req.params.age}`)
})

app.listen(3000, ()=>{
    console.log("Running")
});