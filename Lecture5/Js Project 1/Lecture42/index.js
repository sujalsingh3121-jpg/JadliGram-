let todos = [
    {
    text:'Go to gym',
    isCompleted: false
 } ,{
    id:"unique",
    text: "Revision Web Dev",
    isCompleted: false

  },{ 
    id: "unique",
    text: "Take class",
    isCompleted: false
 }
]

const todoForm = document.querySelector("#todo-form");
const todoInput = document.querySelector("#todoInput");
const todoList = document.querySelector("#todo-list");

todoForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const task = todoInput.value.trim();
    if (!task) {
        return;
    }

    const listItem = document.createElement("li");
    listItem.className = "rounded-lg bg-slate-100 px-3 py-2 text-slate-700";
    listItem.textContent = task;
    todoList.append(listItem);
    todoInput.value = "";
    todoInput.focus();
});

function addTodo(todo){
    const li = document.createElement("li")
    li.textContent = todo 
    todoList.append(li);


}

//event deelegation 
todoList.addEventListener('click',(e)=>{
    // console.log(e.target.closest('button'));
    let btn = e.target.closest('button')
    let action = btn?.dataset.action;
    let id = btn?.dataset?.id 

    if(action === "edit"){
        console.log("editing....");
    }
    if(action === "delete"){
        deleteTodo(e,id)
    }
    if(checkbox){
        todos = todos.map((todo) =>{
            if(todo.id === Number(id)){
                return todo 
            }
        })
        console.group(todos);
    }

})

function deletetodo(e,id){
    e.target.closest('li').remove()

    todos = todos.filter((todo) =>{
        if(todo.id !== Number(id)) {
            return todo 
        }
    })
}