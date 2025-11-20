// database.js
const mongoose = require('mongoose');

// Connect to MongoDB (local or Atlas)
mongoose.connect('mongodb://localhost:27017/bibliotheque', {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log('MongoDB connection successful!'))
.catch(err => console.error('MongoDB connection error:', err));
