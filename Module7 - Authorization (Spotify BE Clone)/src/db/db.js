const mongoose = require('mongoose');

async function connectDB(){
    try {
        await mongoose.connect(
            process.env.MONGO_URI
        )
        console.log("MongoDB cluster connected successfully");
    }
    catch(error){
        console.log("Database connection error: ", error);
    }
}

module.exports = connectDB;