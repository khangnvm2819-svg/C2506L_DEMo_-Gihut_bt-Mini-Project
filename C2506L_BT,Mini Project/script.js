const todoInput = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");

let todos = [];
let editIndex = -1;

// Render danh sách
function renderTodos() {
  todoList.innerHTML = "";
  todos.forEach((todo, index) => {
    const li = document.createElement("li");
    li.textContent = todo.text;
    if (todo.completed) li.classList.add("completed");

    const actions = document.createElement("div");
    actions.classList.add("actions");

    const btnEdit = document.createElement("button");
    btnEdit.textContent = "Sửa";
    btnEdit.classList.add("edit");
    btnEdit.onclick = () => editTodo(index);

    const btnDelete = document.createElement("button");
    btnDelete.textContent = "Xóa";
    btnDelete.classList.add("delete");
    btnDelete.onclick = () => deleteTodo(index);

    const btnDone = document.createElement("button");
    btnDone.textContent = "Hoàn thành";
    btnDone.classList.add("done");
    btnDone.onclick = () => toggleComplete(index);

    actions.append(btnEdit, btnDelete, btnDone);
    li.appendChild(actions);
    todoList.appendChild(li);
  });
}

// Thêm / Cập nhật
addBtn.addEventListener("click", () => {
  const text = todoInput.value.trim();
  if (text === "") return alert("Vui lòng nhập công việc!");

  if (editIndex === -1) {
    todos.push({ text, completed: false });
  } else {
    todos[editIndex].text = text;
    editIndex = -1;
    addBtn.textContent = "Thêm";
  }

  todoInput.value = "";
  renderTodos();
});

// Sửa
function editTodo(index) {
  todoInput.value = todos[index].text;
  addBtn.textContent = "Cập nhật";
  editIndex = index;
}

// Xóa
function deleteTodo(index) {
  todos.splice(index, 1);
  renderTodos();
}

// Hoàn thành
function toggleComplete(index) {
  todos[index].completed = !todos[index].completed;
  renderTodos();
}