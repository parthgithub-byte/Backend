const express = require('express');

const app = express();

app.get('/', (req,res)=>{
    res.send("Hello World");
})

app.get('/about', (req,res)=>{
    res.send("About Page");
})

app.use((req,res)=>{
    res.status(404).send("404 - Page No Found");
})

app.listen(3000, ()=>{
    console.log("Server started on http://localhost:3000/");
});