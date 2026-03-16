let todos = JSON.parse(localStorage.getItem("myTodos")) || [
   { id: 1, task: "Mua bánh chưng", done: false },
   { id: 2, task: "Dọn nhà đón Tết", done: false },
   { id: 3, task: "Gói bánh chưng", done: false },
   { id: 4, task: "Trang trí nhà cửa bằng hoa mai, hoa đào", done: false },
];

const todoInput = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoContainer = document.getElementById('todo-list');

function renderTodos() {
   todoContainer.innerHTML = "";
   todos.forEach((item) => {
      const todoItem = document.createElement('div');
      todoItem.className = `todo-item ${item.done ? 'completed' : ''}`;
      todoItem.dataset.id = item.id;

      todoItem.innerHTML = `
            <div class="item-content">
                <div class="status-icon">${item.done ? '✓' : ''}</div>
                <span class="task-name">${item.task}</span>
            </div>
            <button class="delete-btn">🗑️</button>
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

todoContainer.addEventListener('click', (e) => {
   const todoItem = e.target.closest('.todo-item');
   if (!todoItem) return;
   const id = parseInt(todoItem.dataset.id);

   if (e.target.classList.contains('delete-btn')) {
      const itemToDelete = todos.find(t => t.id === id);
      const confirmDelete = confirm(`Bạn có chắc muốn xóa công việc "${itemToDelete.task}"?`);
      if (confirmDelete) {
         todos = todos.filter(t => t.id !== id);
         saveAndRender();
      }
   } else {
      todos = todos.map(t => {
         if (t.id === id) return { ...t, done: !t.done };
         return t;
      });
      saveAndRender();
   }
});

addBtn.addEventListener('click', addNewTodo);
todoInput.addEventListener('keypress', (e) => {
   if (e.key === 'Enter') addNewTodo();
});

window.onload = function () {
   saveAndRender();
};