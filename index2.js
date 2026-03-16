const todos = [
   { id: 1, task: "Mua bánh chưng", done: false },
   { id: 2, task: "Dọn nhà đón Tết", done: false },
   { id: 3, task: "Gói bánh chưng", done: false },
   { id: 4, task: "Trang trí nhà cửa", done: false },
];

function renderTodos(data) {
   const todoContainer = document.getElementById('todo-list');
   todoContainer.innerHTML = "";

   data.forEach(item => {
      const todoItem = document.createElement('div');
      todoItem.className = 'todo-item';

      todoItem.innerHTML = `
            <span class="icon">🌸</span>
            <span class="task-name">${item.task}</span>
            <span class="status">${item.done ? 'Đã xong' : 'Chưa làm'}</span>
        `;

      todoContainer.appendChild(todoItem);
   });
}

window.onload = function () {
   renderTodos(todos);

   if (!localStorage.getItem("myTodos")) {
      localStorage.setItem("myTodos", JSON.stringify(todos));
      document.getElementById('status-msg').innerText = "Đã lưu vào localStorage lần đầu tiên • Refresh trang để kiểm tra";
   } else {
      document.getElementById('status-msg').innerText = "Dữ liệu đã tồn tại trong localStorage.";
   }
};