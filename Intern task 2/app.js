// Selectors
const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');

// Event: Add new task
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const taskText = input.value.trim();
  if (!taskText) return;  // Ignore empty

  addTask(taskText);
  input.value = '';  // Clear input
});

// Function to add a task to the list
function addTask(taskText) {
  const li = document.createElement('li');

  // Task text span, click toggles completion
  const span = document.createElement('span');
  span.textContent = taskText;
  span.addEventListener('click', () => {
    li.classList.toggle('completed');
  });

  // Delete button
  const delBtn = document.createElement('button');
  delBtn.textContent = 'Delete';
  delBtn.className = 'delete-btn';
  delBtn.addEventListener('click', () => {
    list.removeChild(li);
  });

  li.appendChild(span);
  li.appendChild(delBtn);

  list.appendChild(li);
}
