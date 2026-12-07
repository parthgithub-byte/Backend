const musicModel = require('../models/music.model');
const albumModel = require('../models/album.model');
const {uploadFile} = require('../services/storage.service');

async function createMusic(req, res){
    const {title} = req.body;
    const file = req.file;

    if(!file){
        return res.status(400).json({message: "File not uploaded"});
    }

    const result = await uploadFile(file.buffer.toString('base64'));
    
    const music = await musicModel.create({
        uri: result.url,
        title,
        artist: req.user.id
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

async function createAlbum(req, res){
    const {title, musicIds} = req.body;

    const album = await albumModel.create({
        title,
        musics: musicIds,
        artist: req.user.id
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

async function getAllMusics(req, res){
    const musics = await musicModel
        .find()
        .skip(1)
        .limit(2)
        .populate("artist", "username email");
    
    res.status(200).json({
        message: "Music fetched successfully",
        musics: musics
    })
}

async function getAllAlbums(req, res){
    const albums = await albumModel
        .find()
        .limit(2)
        .select('title artist')
        .populate('artist', 'username');

    res.status(200).json({
        message: "Albums fetched successfully",
        albums: albums
    })
}

async function getAlbumMusics(req, res){
    const albumId = req.params.albumId;
    const album = await albumModel.findById(albumId).populate("artist", "username email").populate('musics');

    if(!album){
        return res.status(404).json({message: "Album not found"});
    }
    return res.status(200).json({
        message: "Album musics fetched succesfully",
        album: album
    })
}

module.exports = {createMusic, createAlbum, getAllMusics, getAllAlbums, getAlbumMusics};