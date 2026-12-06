const musicModel = require('../models/music.model');
const albumModel = require('../models/album.model');
const {uploadFile} = require('../services/storage.service');
const jwt = require('jsonwebtoken');

async function createMusic(req, res){
    const token = req.cookies.token;

    if (!token){
        return res.status(401).json({
            message: "Unauthorized"
        })
    }

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if (decoded.role!='artist'){
            return res.status(403).json({message: "Forbidden: You do not have access to create music"})
        }

        const {title} = req.body;
        const file = req.file;

        if(!file){
            return res.status(400).json({message: "File not uploaded"});
        }

        const result = await uploadFile(file.buffer.toString('base64'));
        
        const music = await musicModel.create({
            uri: result.url,
            title,
            artist: decoded.id
        })

        res.status(201).json({
            message: "Music created successfully",
            music: {
                id: music._id,
                uri: music.uri,
                title: music.title,
                artist: music.artist
            }
        })
    }
    catch(err){
        console.log(err);
        return res.status(401).json({message: "Unauathorized"});
    }
}

async function createAlbum(req, res){
    const token = req.cookies.token;
    
    if (!token){
        return res.status(401).json({
            message: "Unauthorized"
        })
    }

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if(decoded.role!='artist'){
            return res.status(403).json({
                message: "Action forbidden"
            })
        }

        const {title, musicIds} = req.body;

        const album = await albumModel.create({
            title,
            musics: musicIds,
            artist: decoded.id
        })

        res.status(201).json({
            message: "Album created successfully",
            album: {
                id: album._id,
                title: album.title,
                songs: album.musics,
                artist: album.artist
            }
        })

    }
    catch(err){
        console.log(err);
        return res.status(401).json({
            message: "Unauthorized"
        })
    }
}


module.exports = {createMusic, createAlbum};