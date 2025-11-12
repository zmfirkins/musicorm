require('dotenv').config();
const { Sequelize, DataTypes } = require('sequelize');

// Connect to SQLite database
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: process.env.DB_NAME || 'music_library.db'
});

// Define Track model
const Track = sequelize.define('Track', {
  trackId: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  songTitle: {
    type: DataTypes.STRING,
    allowNull: false
  },
  artistName: {
    type: DataTypes.STRING,
    allowNull: false
  },
  albumName: {
    type: DataTypes.STRING,
    allowNull: false
  },
  genre: {
    type: DataTypes.STRING,
    allowNull: false
  },
  duration: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  releaseYear: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
}, {
  timestamps: false
});

// Function to create database and table
async function setupDatabase() {
  try {
    await sequelize.authenticate();
    console.log('Database connected!');
    await sequelize.sync({ force: true }); // Creates the table, drops if exists
    console.log('Tracks table created!');
    await sequelize.close();
    console.log('Database connection closed.');
  } catch (error) {
    console.error('Error setting up database:', error);
  }
}

// Run setup if this file is called directly
if (require.main === module) {
  setupDatabase();
}

// Export for seed.js and server.js
module.exports = { sequelize, Track };
