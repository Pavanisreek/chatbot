const express = require('express')
const cors = require('cors')
const path = require('path')
const app = express()
app.use(cors())
app.use(express.json())

const mock = require('./mockData')

//-----------------------
// API ROUTES
//-----------------------
app.get('/api/sessions', (req, res) => {
  res.json(mock.sessions)
})

app.get('/api/new-chat', (req, res) => {
  const newId = 's' + (mock.sessions.length + 1)
  mock.sessions.push({id: newId, title: 'New Chat'})
  mock.conversations[newId] = []
  res.json({sessionId: newId})
})

app.get('/api/session/:id', (req, res) => {
  const id = req.params.id
  res.json(mock.conversations[id] || [])
})

app.post('/api/chat/:id', (req, res) => {
  const {question} = req.body

  const mockResponse = {
    sender: 'bot',
    text: 'Here is a response with a table!',
    table: [
      {item: 'Apple', qty: 10},
      {item: 'Banana', qty: 5},
      {item: 'Orange', qty: 12},
    ],
  }

  mock.conversations[req.params.id].push({sender: 'user', text: question})
  mock.conversations[req.params.id].push(mockResponse)

  res.json(mockResponse)
})

//-----------------------
// SERVE REACT BUILD (PRODUCTION)
//-----------------------
app.use(express.static(path.join(__dirname, '../frontend/build')))

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/build/index.html'))
})

//-----------------------
const PORT = 5000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
