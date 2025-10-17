require("dotenv").config() // running the function here directly
const express = require('express');
const app = express();
const mongoose = require('mongoose');
const logger = require('morgan');
const cors = require('cors');

// Import the controller file
const petRouter = require('./controllers/pets.js');

app.use(cors({ origin: 'http://localhost:5173'}));
// All other server code below

mongoose.connect(process.env.MONGODB_URI);

mongoose.connection.on('connected', () => {
    console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});

//middleware
app.use(express.json()); // parse json into JS
app.use(logger('dev'));


//Routes go here
app.use('/pets', petRouter); // router to the '/pets' router



app.listen(3000, () => {
    console.log('The Pets API is ready and listening on port: ', 3000);
})