const express = require('express')
const cors = require('cors')
require('dotenv').config()

const foodRoutes = require('./routes/foodRoutes')

const app = express()

app.use(cors())
app.use(express.json())

app.use('/api/foods', foodRoutes)

app.get('/', (req, res) => {
  res.send('Freshi Backend is running')
})

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})