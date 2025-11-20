// models/Livre.js
const mongoose = require('mongoose');

// Define the schema for a book
const livreSchema = new mongoose.Schema({
    titre: {
        type: String,
        required: true
    },
    auteur: {
        type: String,
        required: true
    },
    date_publication: {
        type: Date,
        required: true
    },
    genre: {
        type: String,
        required: true
    },
    disponible: {
        type: Boolean,
        default: true
    }
});

// Create the model from the schema
const Livre = mongoose.model('Livre', livreSchema);

module.exports = Livre;
