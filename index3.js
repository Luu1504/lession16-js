let todos = JSON.parse(localStorage.getItem("myTodos")) || [
   { id: 1, task: "Mua bánh chưng", done: false },
   { id: 2, task: "Dọn nhà đón Tết", done: false },
   { id: 3, task: "Gói bánh chưng", done: false },
   { id: 4, task: "Trang trí nhà cửa", done: false },
];

const todoInput = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoContainer = document.getElementById('todo-list');

function renderTodos() {
   todoContainer.innerHTML = "";
   todos.forEach((item) => {
      const todoItem = document.createElement('div');
      todoItem.className = `todo-item ${item.done ? 'completed' : ''}`;

      todoItem.innerHTML = `
            <div class="status-icon">${item.done ? '✓' : '○'}</div>
            <span class="task-name">${item.task}</span>
        `;

      todoContainer.appendChild(todoItem);
   });
}

function saveAndRender() {
   localStorage.setItem("myTodos", JSON.stringify(todos));
   renderTodos();
}

function addNewTodo() {
   const taskValue = todoInput.value.trim();
   if (taskValue === "") return;

   const newTodo = {
      id: Date.now(),
      task: taskValue,
      done: false
   };

   todos.push(newTodo);
   saveAndRender();
   todoInput.value = "";
   todoInput.focus();
}

addBtn.addEventListener('click', addNewTodo);

todoInput.addEventListener('keypress', (e) => {
   if (e.key === 'Enter') {
      addNewTodo();
   }
});

window.onload = function () {
   saveAndRender();
};