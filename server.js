const express = require('express');
const app = express();
const port = 3000;

app.use(express.static('public'));
app.use(express.json());

let todos = [];

app.get('/api/todos', (req, res) => {
  res.json(todos);
});

app.post('/api/todos', (req, res) => {
  const todo = req.body.task;
  todos.push({ task: todo, completed: false });
  res.status(201).send('Added');
});

app.listen(3000, '0.0.0.0', () => {
  console.log("Server running at http://0.0.0.0:3000");
});

