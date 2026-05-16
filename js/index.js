// select dom  element
const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const list = document.getElementById('todo-list');

const saved = localStorage.getItem('todos');

let todos = saved ? JSON.parse(saved) : [];

function savedTodos() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

function createTodoNode(todo, index) {

  const li = document.createElement('li');

  // checkbox to toggle completion
  const checkbox = document.createElement('input');

  checkbox.type = 'checkbox';

  checkbox.checked = !!todo.completed;

  checkbox.addEventListener('change', () => {

    todo.completed = checkbox.checked;

    savedTodos();

    render();
  });

  // text of todo
  const textspan = document.createElement('span');

  textspan.textContent = todo.text;

  textspan.style.margin = '0 8px';

  if (todo.completed) {
    textspan.style.textDecoration = 'line-through';
  }

  // add double click event to edit
  textspan.addEventListener('dblclick', () => {

    const newText = prompt('edit todo', todo.text);

    if (newText !== null) {

      todo.text = newText.trim();
      textspan.textContent = todo.text;
      savedTodos();

      render();
    }
  });

  // delete todo
  const delbtn = document.createElement('button');

  delbtn.textContent = 'delete';

  delbtn.addEventListener('click', () => {

    todos.splice(index, 1);

    render();

    savedTodos();
  });

  li.appendChild(checkbox);

  li.appendChild(textspan);

  li.appendChild(delbtn);

  return li;
}

function render() {

  list.innerHTML = '';

  todos.forEach((todo, index) => {

    const node = createTodoNode(todo, index);

    list.appendChild(node);
  });
}

function addTodo() {

  const text = input.value.trim();

  if (!text) {
    return;
  }

  todos.push({ text, completed: false });

  input.value = '';

  render();

  savedTodos();
}

addBtn.addEventListener('click', addTodo);

render();
input.addEventListener('keypress', (e) => {

  if (e.key === 'Enter') {
    addTodo();
  }
});