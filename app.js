const express = require('express');
const bodyParser = require('body-parser');
const Livre = require('./models/Livre');
require('./database'); // Import MongoDB connection

const app = express();
const port = 3000;

// Middleware to parse JSON request bodies
app.use(bodyParser.json());

// --- Root route ---
app.get('/', (req, res) => {
    res.send('Welcome to the Bibliothèque API!');
});

// --- CRUD Routes ---

// POST /livres : Add a new book
app.post('/livres', async (req, res) => {
    try {
        const { titre, auteur, date_publication, genre, disponible } = req.body;
        const livre = new Livre({ titre, auteur, date_publication, genre, disponible });
        await livre.save();
        res.status(201).json({ message: 'Book added successfully', livre });
    } catch (err) {
        res.status(500).json({ message: 'Error adding the book', error: err });
    }
});

// GET /livres : Get all books
app.get('/livres', async (req, res) => {
    try {
        const livres = await Livre.find();
        res.status(200).json(livres);
    } catch (err) {
        res.status(500).json({ message: 'Error retrieving books', error: err });
    }
});

// PUT /livres/:id : Update a specific book by ID
app.put('/livres/:id', async (req, res) => {
    try {
        const { titre, auteur, date_publication, genre, disponible } = req.body;
        const livre = await Livre.findByIdAndUpdate(
            req.params.id,
            { titre, auteur, date_publication, genre, disponible },
            { new: true } // Return the updated document
        );

        if (!livre) return res.status(404).json({ message: 'Book not found' });

        res.status(200).json({ message: 'Book updated', livre });
    } catch (err) {
        res.status(500).json({ message: 'Error updating the book', error: err });
    }
});

// DELETE /livres/:id : Delete a specific book by ID
app.delete('/livres/:id', async (req, res) => {
    try {
        const livre = await Livre.findByIdAndDelete(req.params.id);
        if (!livre) return res.status(404).json({ message: 'Book not found' });

        res.status(200).json({ message: 'Book deleted' });
    } catch (err) {
        res.status(500).json({ message: 'Error deleting the book', error: err });
    }
});

// Start the server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
