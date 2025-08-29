document.getElementById('todo-form').addEventListener('submit', async function(e) {
  e.preventDefault();
  const task = document.getElementById('task').value;

  await fetch('/api/todos', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ task })
  });

  document.getElementById('task').value = '';
  loadTodos();
});

async function loadTodos() {
  const res = await fetch('/api/todos');
  const todos = await res.json();

  const list = document.getElementById('todo-list');
  list.innerHTML = '';
  todos.forEach(todo => {
    const li = document.createElement('li');
    li.textContent = todo.task;
    list.appendChild(li);
  });
}

loadTodos();
