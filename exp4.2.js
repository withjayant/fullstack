// server.js

// 1. Import Express
const express = require('express');

// 2. Initialize the Express application
const app = express();
const PORT = 3000;

// 3. Middleware to parse incoming JSON requests
app.use(express.json());

// 4. In-memory data store (an array of card objects)
let cards = [
  { id: 1, suit: 'Hearts', value: 'Queen' },
  { id: 2, suit: 'Clubs', value: '3' },
  { id: 3, suit: 'Diamonds', value: 'King' },
];
// A simple counter for generating new unique IDs
let nextId = 4;


// 5. Define API Routes (Endpoints)

/**
 * @route   GET /cards
 * @desc    Get all playing cards
 * @access  Public
 */
app.get('/cards', (req, res) => {
  res.status(200).json(cards);
});

/**
 * @route   GET /cards/:id
 * @desc    Get a single card by its ID
 * @access  Public
 */
app.get('/cards/:id', (req, res) => {
  // Find the card by ID from the request parameters
  const cardId = parseInt(req.params.id);
  const card = cards.find(c => c.id === cardId);

  if (card) {
    res.status(200).json(card);
  } else {
    // If card is not found, send a 404 Not Found response
    res.status(404).json({ message: 'Card not found' });
  }
});

/**
 * @route   POST /cards
 * @desc    Add a new card to the collection
 * @access  Public
 */
app.post('/cards', (req, res) => {
  const { suit, value } = req.body;

  // Basic validation
  if (!suit || !value) {
    return res.status(400).json({ message: 'Suit and value are required' });
  }

  const newCard = {
    id: nextId++,
    suit: suit,
    value: value,
  };

  cards.push(newCard);
  // Respond with 201 Created and the new card object
  res.status(201).json(newCard);
});

/**
 * @route   DELETE /cards/:id
 * @desc    Delete a card by its ID
 * @access  Public
 */
app.delete('/cards/:id', (req, res) => {
  const cardId = parseInt(req.params.id);
  // Find the index of the card to be deleted
  const cardIndex = cards.findIndex(c => c.id === cardId);

  if (cardIndex !== -1) {
    // Remove the card using its index
    cards.splice(cardIndex, 1);
    res.status(200).json({ message: 'Card deleted successfully' });
  } else {
    res.status(404).json({ message: 'Card not found' });
  }
});


// 6. Start the server and listen for connections
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});