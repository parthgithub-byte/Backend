const express = require('express');
const noteModel = require('../models/note.model.js');

/*
CRUD:

- POST /notes => Create a note
- GET /notes => Get all notes
- DELETE /notes:id => Delete a note
- PATCH /notes:id => Update a note
*/

const app = express();
app.use(express.json());

// app.post('/note', (req,res)=>{
//     const data = req.body;
//     noteModel.create({
//         title: data.title,
//         description: data.description
//     })
// })

app.post('/note', async (req,res)=>{
    // console.log("Content-Type:", req.headers['content-type']);
    // console.log("Request body:", req.body);

    const data = req.body;
    await noteModel.create({
        title: data.title,
        description: data.description
    })

    res.status(201).json({
        message: "Note created successfully"
    })
})

app.get('/notes', async (req, res)=>{
    const notes = await noteModel.find();   // always returns an array of all the results

    res.status(200).json({
        message: "Notes fetched successfully",
        notes: notes
    })
})

// findOne() returns first matching obect, instead of their array like in find()
app.get('/noteOne', async (req, res)=>{
    const note = await noteModel.findOne({
        title:"test_title"
    })
    res.status(200).json({
        message: "Note fethed successfully",
        note: note
    })
})

// using find() with a search query returns all the matching ones, not just first
app.get('/notesAll', async (req, res)=>{
    const notes = await noteModel.find({
        title:"test_title"
    })

    res.status(200).json({
        message: "Notes fetched successfully",
        notes: notes
    })
})

app.delete('/note/:id', async (req, res)=>{
    const id = req.params.id;
    await noteModel.findOneAndDelete({
        _id:id
    })

    res.status(200).json({
        message: "Note deleted successfully"
    })
})

app.patch('/note/:id', async (req, res)=>{
    const id = req.params.id;
    const description = req.body.description;

    await noteModel.findOneAndUpdate({_id:id}, {description: description});
    // first parameter for querying the targer, second consists of object of paramaters to change

    res.status(200).json({
        message: "Note Updated successfully"
    })
})

module.exports = app;