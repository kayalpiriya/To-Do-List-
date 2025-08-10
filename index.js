let button = document.getElementById("add")
let todoList = document.getElementById("todoList")
let input = document.getElementById("input")

let todos = JSON.parse(localStorage.getItem("todos")) || [];


window.addEventListener("DOMContentLoaded", () => {
    todos.forEach(todo => addtodo(todo));
});

button.addEventListener("click",()=>{
    if(input.value.trim() === "") return;
    todos.push(input.value)
    localStorage.setItem("todos", JSON.stringify(todos));
    addtodo(input.value)
    input.value = ""
})

function addtodo(todo){
 let para =document.createElement("p")
para.innerText = todo;


para.addEventListener("click", () => {
    todos = todos.filter(t => t !== todo);
    localStorage.setItem("todos", JSON.stringify(todos));
    todoList.removeChild(para);
})
todoList.appendChild(para);
}
