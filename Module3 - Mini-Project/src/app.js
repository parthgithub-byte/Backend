const express = require('express');

const app = express();
//instantiating the server object of express

const notes = [];

app.use(express.json());

// using the post method, used to post data from frontend to backend
app.post('/notes', (req,res)=>{
    console.log(req.body);  // logging the data sent by the frontend through the request object
    notes.push(req.body);

    // 201: status code denoting a new resource has been created, a successful post request
    res.status(201).json({
        message: "Note created successfully"
    });
})

// using the get method, used to get information fropm server to client, it can have the same api route
app.get('/notes', (req, res)=>{
    
    // 200: statuis code telling request sent correctly, a successful get method 
    res.status(200).json({
        message : "Notes fetched successfully",
        notes: notes
    })
})

// using the delete method, deletes the data present in the server
app.delete('/notes/:index', (req, res)=>{
    const index = req.params.index;
    console.log("Index of the record to be deleted: ", index);
    delete notes[index];

    res.status(200).json({
        message: "note deleted successfully"
    })
})

// using the patch method for updating an indexed data in the server
app.patch('/notes/:index', (req,res)=>{
    const index = req.params.index;
    console.log("Updating the data at index: ", index);
    const title = req.body.title;
    const description = req.body.description;
    notes[index].title = title;
    notes[index].description = description;

    res.status(200).json({
        message: "Updated the data"
    });
})

module.exports = app;
// exporting it for use outside
