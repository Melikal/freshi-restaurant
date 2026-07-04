const pool = require('../db')

// GET all foods
const getFoods = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM foods')
    res.json(result.rows)
  } catch (error) {
    console.log(error)
    res.status(500).send('Server error')
  }
}

module.exports = { getFoods }