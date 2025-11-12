require('dotenv').config();
console.log('PORT from .env:', process.env.PORT);
console.log('DB_NAME from .env:', process.env.DB_NAME);

const express = require('express');
const { sequelize, Track } = require('./database/setup');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json()); // Parse JSON request bodies

// Test root route
app.get('/', (req, res) => {
  res.send('Music Library API is running!');
});

// GET all tracks
app.get('/api/tracks', async (req, res) => {
  try {
    const tracks = await Track.findAll();
    res.json(tracks);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch tracks.' });
  }
});

// GET track by ID
app.get('/api/tracks/:id', async (req, res) => {
  try {
    const track = await Track.findByPk(req.params.id);
    if (!track) return res.status(404).json({ error: 'Track not found.' });
    res.json(track);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch track.' });
  }
});

// POST new track
app.post('/api/tracks', async (req, res) => {
  const { songTitle, artistName, albumName, genre, duration, releaseYear } = req.body;
  if (!songTitle || !artistName || !albumName || !genre || !duration || !releaseYear) {
    return res.status(400).json({ error: 'All fields are required.' });
  }
  try {
    const newTrack = await Track.create({ songTitle, artistName, albumName, genre, duration, releaseYear });
    res.status(201).json(newTrack);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create track.' });
  }
});

// PUT update track
app.put('/api/tracks/:id', async (req, res) => {
  try {
    const track = await Track.findByPk(req.params.id);
    if (!track) return res.status(404).json({ error: 'Track not found.' });

    const { songTitle, artistName, albumName, genre, duration, releaseYear } = req.body;
    await track.update({ songTitle, artistName, albumName, genre, duration, releaseYear });

    res.json(track);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update track.' });
  }
});

// DELETE track
app.delete('/api/tracks/:id', async (req, res) => {
  try {
    const track = await Track.findByPk(req.params.id);
    if (!track) return res.status(404).json({ error: 'Track not found.' });

    await track.destroy();
    res.json({ message: 'Track deleted successfully.' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete track.' });
  }
});

// Start server
app.listen(PORT, async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connected!');
    console.log(`Server running on http://localhost:${PORT}`);
  } catch (err) {
    console.error('Unable to connect to the database:', err);
  }
});
