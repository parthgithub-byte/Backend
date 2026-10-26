const express = require('express');
const app = express();
app.use(express.json());
const postModel = require('../models/post.model.js');
const uploadFile = require('../service/storage.service.js');

// middleware required to process media file, here express.json (raw data) is not suffficient
const multer = require('multer');

// instance used for storing the uploaded files
const upload = multer({storage: multer.memoryStorage()});

// the single multimedia file handled here is the one passed as image in the body's multipart data
app.post('/create-post', upload.single("image"), async(req,res)=>{
    // console.log(req.body);
    // console.log(req.file);

    const result = await uploadFile(req.file.buffer);

    const post = await postModel.create({
        image:result.url,
        caption: req.body.caption
    })

    return res.status(201).json({
        message: "Post created successfully!",
        post
    })
    
})

app.get('/posts', async (req, res)=>{
    const posts = await postModel.find();

    return res.status(200).json({
        message: "Posts fetched successfully",
        posts
    })
})

module.exports = app;