const inp = document.querySelector("input");
const btn = document.querySelector("#add");
const todobox = document.querySelector(".todo-list");
const editbtn = document.querySelector(".edit");
const deletebtn = document.querySelector(".delete");

btn.addEventListener("click", () => {
  const value = inp.value;

  if (value.trim() === "") return;

  todobox.innerHTML += `  <div class="li"> 
          <h3>${value}</h3>
          <div>
            <button class="btn edit">Edit</button>
            <button class="btn delete">Delete</button>
          </div>
        </div>`;

  inp.value = "";
});

todobox.addEventListener("click", (e) => {
  if (e.target.classList.contains("delete")) {
    e.target.parentElement.parentElement.remove();
  }
  if (e.target.classList.contains("edit")) {
    let h3 = e.target.parentElement.parentElement.querySelector("h3");
    let newtask = prompt("Edit Task", h3.innerText);

    if (newtask) {
      h3.innerText = newtask;
    }
  }
});
