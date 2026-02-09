const Joi = require('joi');
const express = require('express');
const app = express();

app.use(express.json());

// Declaring an array of genres(fake database)
const genres = [
    {id: 1, type: 'Horror'},
    {id: 2, type: 'Action'},
    {id: 3, type: 'Adventure'}
    
];

// Select all genres(using GET)
app.get('/api/genres',  (req, res) => {
    res.send(genres);
});

// Add a genre (using POST)
app.post('/api/genres', (req, res) => {
    // Validation
    const { error } = validGenre(req.body);

    if ( error ){
        return res.status(400).json({
            error: error.details[0].message
        });
    }

    // Adding to the array
    const genre = {
        id: genres.length + 1,
        type: req.body.type
    }
    genres.push(genre);
    res.send(genre);
});
// Updating a genre by ID (using PUT)
app.put('/api/genres/:id', (req, res) => {
    // First look up for the person
    const genre = genres.find(g => g.id === parseInt(req.params.id));
     if (!genre) {
        return res.status(404).send('Not found');
    }

    // Validate
    const { error } = validGenre(req.body);

    if ( error ){
        return res.status(400).json({
            error: error.details[0].message
        });
    }
    //And finally update
    genre.type = req.body.type;
    res.send(genres);

});


// Deleting a genre by ID (using DELETE)
app.delete('/api/genres/:id', (req, res) => {
    // First look up for the person
    const genre = genres.find(g => g.id === parseInt(req.params.id));
     if (!genre) {
        return res.status(404).send('Not found');
    } 
    
    // Then remove
    const addGenre = genres.indexOf(genre);
    genres.splice(addGenre, 1);
    res.send(genres);

});

// Search for one genre by ID
app.get('/api/genres/:id', (req, res) => {
    const genre = genres.find (g => g.id === parseInt(req.params.id));
    if (!genre) {
        return res.status(404).send('Not found');
    }
    res.send(genre);
    
});

// Function to be used
function validGenre (genre) {
    const genreSchema = Joi.object({
        type: Joi.string().min(3).required()
    });
    return genreSchema.validate(genre);
}

const portal = process.env.PORT || 4000;
app.listen (portal, () => console.log(`Now on port ${portal}`));