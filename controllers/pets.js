const Pet = require('../models/Pet.js');
const express = require('express');
const router = express.Router();


// Write your routes/controller functions here

//Base path for this router is '/pets'

//CREATE - POST router
router.post('/', async (req, res) => {
    try {
        // Create a new pet with the data from req.body
        const createdPet = await Pet.create(req.body);
        res.status(201).json(createdPet); // 201 created

    } catch (err) {
         // Setup for error handling
         res.status(500).json({ err: err.message });

    }
    // res.json({ message: 'Create Route' }); testing the route in postman
});

//INDEX - Get - /pets
router.get('/', async (req, res) => {
    try {
        const foundPets = await Pet.find();
        res.status(200).json(foundPets);
    } catch (err) {
        res.status(500).json({ err: err.message });
    }

    // res.json('Index Route'); for testing
});

//READ - Get - /pets/:petsId
router.get('/:petsId', async (req, res) => {
    try {
        const foundPet = await Pet.findById(req.params.petsId)
        if (!foundPet) { // if foundPet does not exist
            res.status(404); // not found req at 404
            throw new Error('Pet not found.'); // when throw error it will show up in the catch as err
        }
        res.status(200).json(foundPet); // 200 ok
    } catch (err) {
    // Setup for error handling
    if (res.statusCode === 404) {
        res.json({ err: err.message }); // the message is the one in trhow error(..)
    } else {
        res.status(500).json({ err: err.message });
    }

    }
    // res.json({ message: `Show route with the param ${req.params.petId}` }); // for test
});

//DELETE - delete - /pets/:petsId

router.delete('/:petsId', async (req, res) => {
    try {
        const deletedPet = await Pet.findByIdAndDelete(req.params.petsId)
        if (!deletedPet) { // if foundPet does not exist
            res.status(404); // not found req at 404
            throw new Error('Pet not found.'); // when throw error it will show up in the catch as err
        }
        res.status(200).json(deletedPet); // 200 ok

    } catch (err) {
    // Setup for error handling
    if (res.statusCode === 404) {
        res.json({ err: err.message }); // the message is the one in trhow error(..)
    } else {
        res.status(500).json({ err: err.message });
    }
    }
});


//UPDATE - Put - /pets/:petsId
router.put('/:petId', async (req, res) => {
  // Setting up for our code
  try {
    const updatedPet = await Pet.findByIdAndUpdate(
      req.params.petId,
      req.body,
      { new: true } // say we want new document
    );
    // Add a check for a not found pet
    if (!updatedPet) { // if updatedPet does not exist
      res.status(404); // 
      throw new Error('Pet not found.'); // in catch throw this error
    }
    res.status(200).json(updatedPet); // send updated pet
  } catch (err) {
    //setup for error handling
    // Add code for errors
    if (res.statusCode === 404) {
      res.json({ err: err.message });
    } else {
      res.status(500).json({ err: err.message });
    }
  }
//   res.json({ message: `Update route with the param ${req.params.petId}` }); // test it
});

// Export the router at the bottom of the file
module.exports = router;