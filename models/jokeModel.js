const pool = require('../db');

const getCategories = async () => {
  const result = await pool.query('SELECT name FROM categories');
  return result.rows;
};

const getJokesByCategory = async (category, limit = 100) => {
  const result = await pool.query(
    `SELECT setup, delivery FROM jokes
     JOIN categories ON jokes.category_id = categories.id
     WHERE categories.name = $1
     LIMIT $2`,
    [category, limit]
  );
  return result.rows;
};

const getRandomJoke = async () => {
  const result = await pool.query(
    `SELECT setup, delivery FROM jokes ORDER BY RANDOM() LIMIT 1`
  );
  return result.rows[0];
};

const addJoke = async (category, setup, delivery) => {
  const categoryResult = await pool.query(
    'SELECT id FROM categories WHERE name = $1',
    [category]
  );
  if (categoryResult.rowCount === 0) throw new Error('Invalid category');

  const categoryId = categoryResult.rows[0].id;
  await pool.query(
    'INSERT INTO jokes (category_id, setup, delivery) VALUES ($1, $2, $3)',
    [categoryId, setup, delivery]
  );

  return getJokesByCategory(category);
};

module.exports = {
  getCategories,
  getJokesByCategory,
  getRandomJoke,
  addJoke,
};
