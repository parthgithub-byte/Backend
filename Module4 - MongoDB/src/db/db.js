const mongoose = require('mongoose');

async function connectDB(){
    await mongoose.connect("mongodb+srv://Parth:<db_password>@cluster0.ztp5y1a.mongodb.net/my_db");
    console.log("Connected to DB");
}

module.exports = connectDB;