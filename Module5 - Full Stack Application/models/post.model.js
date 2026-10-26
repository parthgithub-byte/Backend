const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    image: String,
    caption: String
})

const postModel = mongoose.model('post', postSchema);
// here, post is just a collection in the db, we can see it visualized in mongodb compass

module.exports = postModel;