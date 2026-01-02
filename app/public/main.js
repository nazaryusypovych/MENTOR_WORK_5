let todosList = document.getElementById(`todosList`);
let form = document.forms[`todoForm`];
const API_BASE = 'http://localhost:3000';



//Виведення у index.html
function todoHTML(todo) {
    let li = document.createElement(`li`);
    li.innerHTML = `
    <div class="todo" id="todo${todo.id}">
    <label for="check-lable">
      <input onchange="changeCheckbox(${todo.id})" type="checkbox" id="check-lable" ${todo.completed && `checked`}>
      ${todo.text}
    </label>
    <div class="todo-button">
    <button onclick="deleteTodo(${todo.id})">delete</button>
    <button>edit</button>
    </div>
  </div>
    `

    todosList.appendChild(li);

}



function cleanTodosList() {
    todosList.innerText = ``;
}





function render(todos) {
    for (const todo of todos) {
        todoHTML(todo);
    }
}





//GET
async function getTodos(){
    return await fetch(`${API_BASE}` + `/todos?limit=5`)
        .then(response => response.json()) // response - вівповідь від сервера; response.json - перетворення даних на формат JS
        .then(todos => {

            return todos;
        });
}







//POST
form.onsubmit = function (ev) {
    ev.preventDefault();

    let text = this.text.value;

    if (!text){
        alert(`Веддіть Todo`);

    } else {
        fetch(`${API_BASE}` + '/todos', {
            method: 'POST',
            body: JSON.stringify({
                text: text,
                completed: false,
            }),
            headers: {
                'Content-type': 'application/json; charset=UTF-8',
            },
        })
            .then(async () => {

                console.log(`Нотатку додано!`);
                cleanTodosList()
                let todos = await getTodos();
                render(todos);

                this.text.value = ``;
            });
    }
}



//DELETE
async function deleteTodo(id) {
    fetch(`${API_BASE}` + '/todos' + `/${id}`, {
        method: 'DELETE',
    })
        .then((response) => response.json())
        .then(async (json) => {

            console.log(`Todo видалено!`, json);
            cleanTodosList();
            let todos = await getTodos();
            render(todos);
        });
}




//PUT
function changeCheckbox(id) {
    let checkboxTodo = document.querySelector(`#todo${id} input` ).checked; // (PUT) Знаходимо потрібний input за змінюємо значення checkbox

    fetch(`${API_BASE}` + '/todos' + `/${id}`, {
        method: 'PUT',
        body: JSON.stringify({
            completed: checkboxTodo // Записуємо оновлене значення на сервер
        }),
        headers: {
            'Content-type': 'application/json; charset=UTF-8',
        },
    })
        .then((response) => response.json())
        .then((todo) => console.log(todo));
}







//Вивід todos
let todos = await getTodos();
render(todos);