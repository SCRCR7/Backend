// create a server and export it to server to run

const express = require('express');
const app = express();
const Note = require("./model/note.model");
const cores = require("cors");
app.use(express.json());
const path = require("path");

const pathToPublic = path.join(__dirname,"../public");
app.use(express.static(pathToPublic));

app.use(cores());
// create note 
// post -  api /notes req.body 

app.post("/notes",async (req,res)=>{
  const {title,description} = req.body
  const note = await Note.create({
    title,description
  })
  res.status(201).json({
    message:"Note created Sucessfully",
note
  })
})


app.get("/notes",async (req,res)=>{
    const notes = await Note.find();
    res.status(200).json({
        message:"Notes Data Get Sucessfully",
        notes
    })
})


// delete api note
// /notes/:whichIndex = req.param recieve :id in {id : objID} model Note.findByIdAndDelete(id); res


app.delete("/notes/:id",async (req,res)=>{
    const {id} = req.params; // destructure 

    const note = await Note.findByIdAndDelete(id);

    res.status(200).json({
        message:"Note Deleted Succefully",
        note
    })
})


// update patch partial update /notes/:id findByIdAndUpdate(id)

app.patch("/notes/:id",async (req,res)=>{
    const {id} = req.params
    const {title,description} = req.body
    const note = await Note.findByIdAndUpdate(id,{title,description});
 
    res.status(200).json({
        message:"Note Data Updated Sucessfully",
        note
    })
})




module.exports = app