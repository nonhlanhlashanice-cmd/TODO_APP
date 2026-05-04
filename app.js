const todoForm = document.querySelector('form');
const todoInput = document.getElementById('todo-input');
const todoListUL = document.getElementById('todo-list');

let allTodos = getTodos();
updateTodoList();

todoForm.addEventListener('submit', function(e){
    e.preventDefault();
    addTodo();
});

function addTodo(){
    const todoText = todoInput.value.trim();

    if(todoText.length > 0){
         const todoObject = {
            text: todoText,
            completed: false 
         }
        allTodos.push(todoObject);
        updateTodoList();
        saveTodos();
        todoInput.value = ""; 
    } 
}

function updateTodoList(){
    todoListUL.innerHTML = "";
    allTodos.forEach((todo, todoIndex)=>{
        const todoItem = createTodoItem(todo, todoIndex);
        todoListUL.append(todoItem);
    });
}

function createTodoItem(todo, todoIndex){
    const todoId = "todo-"+todoIndex;
    const todoLI = document.createElement("li");
    const todotext = todo.text;
    todoLI.className = "todo";
    todoLI.innerHTML =`
    <input type="checkbox" id="${todoId}">
                <label class="custom-checkbox" for="${todoId}">
                  <img fill="transparent" src="./check.png" alt="Check icon">
                </label>
                <label for="${todoId}" class="todo-text">
                    ${todotext}
                </label>
                <button class="delete-btn">Delete
                  <img fill="var(--secondary-color)" src="./delete.png" alt="Delete icon">
                </button>
    `
    const deleteButton = todoLI.querySelector(".delete-btn");
    deleteButton.addEventListener("click", ()=>{
        deleteTodoItem(todoIndex);    
    })
    const checkbox = todoLI.querySelector("input");
    checkbox.addEventListener("change", ()=>{
        allTodos[todoIndex].completed = checkbox.checked;
        saveTodos();
    })
    checkbox.checked = todo.completed;
    return todoLI;
}

function deleteTodoItem(todoIndex){
    allTodos = allTodos.filter((_, i)=> i !== todoIndex);
    saveTodos();
    updateTodoList();
}

function saveTodos(){
    const todoJson = JSON.stringify(allTodos);
    localStorage.setItem("todos", todoJson);
}

function getTodos(){
    const todos = localStorage.getItem("todos") || "[]";
    return JSON.parse(todos);
}