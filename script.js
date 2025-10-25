// 1 
console.log("Student: Ilnur Saipiyev");
console.log("Group: SE-2439");
alert("Hello, JavaScript World!");

let studentName = "Ilnur";
let studentAge = 17;
let isActive = true;

let x = 15, y = 3;
console.log("Addition:", x + y);
console.log("Subtraction:", x - y);
console.log("Multiplication:", x * y);
console.log("Division:", x / y);

let message = `Hi! I'm ${studentName}, I'm ${studentAge} years old.`;
console.log(message);

function showVariables() {
  console.log("Variables shown above!");
  alert("Open console to see the variable outputs.");
}

//  2 
function changeText() {
  document.getElementById("text").innerText = "Text updated successfully!";
}

function changeColor() {
  const box = document.getElementById("box");
  box.style.backgroundColor = box.style.backgroundColor === "lightblue" ? "white" : "lightblue";
}

function changeFontSize() {
  const box = document.getElementById("box");
  box.style.fontSize = box.style.fontSize === "22px" ? "16px" : "22px";
}

function addItem() {
  const list = document.getElementById("myList");
  const newItem = document.createElement("li");
  newItem.textContent = "New List Item " + (list.children.length + 1);
  list.appendChild(newItem);
}

function removeItem() {
  const list = document.getElementById("myList");
  if (list.lastElementChild) list.removeChild(list.lastElementChild);
}

//  3 
const hoverBox = document.getElementById("hoverBox");
hoverBox.addEventListener("mouseover", () => {
  hoverBox.style.backgroundColor = "lightgreen";
});
hoverBox.addEventListener("mouseout", () => {
  hoverBox.style.backgroundColor = "#ddd";
});

const liveInput = document.getElementById("liveInput");
const display = document.getElementById("display");
liveInput.addEventListener("keyup", () => {
  display.textContent = liveInput.value;
});

const form = document.getElementById("myForm");
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("nameField").value.trim();
  const email = document.getElementById("emailField").value.trim();
  const password = document.getElementById("passwordField").value.trim();
  const error = document.getElementById("error");

  if (name === "" || email === "" || password === "") {
    error.textContent = "Please fill in all fields!";
  } else {
    error.textContent = "";
    alert("Form submitted successfully!");
    form.reset();
  }
});

//  4 
let tasks = [];

function addTask() {
  const input = document.getElementById("taskInput");
  const taskText = input.value.trim();
  const list = document.getElementById("taskList");

  if (taskText === "") return;

  const li = document.createElement("li");
  li.textContent = taskText;

  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.classList.add("delete-btn");

  delBtn.onclick = function () {
    list.removeChild(li);
    tasks = tasks.filter((t) => t !== taskText);
  };

  li.onclick = function () {
    li.style.textDecoration = li.style.textDecoration === "line-through" ? "none" : "line-through";
  };

  li.appendChild(delBtn);
  list.appendChild(li);
  tasks.push(taskText);
  input.value = "";

  console.log("Tasks:", tasks);
}
