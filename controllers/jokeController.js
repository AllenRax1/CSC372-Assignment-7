const model = require('../models/jokeModel');

// Named async function for GET /categories
async function getCategories(req, res) {
  const categories = await model.getCategories();
  res.json(categories);
}

// Named async function for GET /category/:category
async function getJokesByCategory(req, res) {
  const { category } = req.params;
  const { limit } = req.query;
  try {
    const jokes = await model.getJokesByCategory(category, limit);
    if (jokes.length === 0) throw new Error('Category not found');
    res.json(jokes);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

// Named async function for GET /random
async function getRandomJoke(req, res) {
  const joke = await model.getRandomJoke();
  res.json(joke);
}

// Named async function for POST /joke/add
async function addJoke(req, res) {
  const { category, setup, delivery } = req.body;
  if (!category || !setup || !delivery) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  try {
    const updated = await model.addJoke(category, setup, delivery);
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

// Export all functions as a single object
module.exports = {
  getCategories,
  getJokesByCategory,
  getRandomJoke,
  addJoke,
};
