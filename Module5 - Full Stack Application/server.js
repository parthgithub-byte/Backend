require("dotenv").config(); // needs to be at the top before db or app are instantiated
const app = require("./src/app");
const connectDB = require("./db/db");

connectDB();

app.listen('3000', ()=>{
    console.log("Server started at http://localhost:3000/");
})