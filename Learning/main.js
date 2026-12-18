const form = document.querySelector(".form-container");
const inputform = document.querySelector(".form-input");
const listcontainer = document.querySelector(".list-container");

const state = {
  inputvalue: "",
};

inputform.addEventListener("change", (event) => {
  const value = event.target.value;
  state.inputvalue = value;
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!state.inputvalue) return alert("Write somthing in input");

  const listitem = document.createElement("div");
  listitem.classList.add("list-item");
  const span = document.createElement("span");
  span.textContent = state.inputvalue;

  const button = document.createElement("button");
  button.textContent = "Delete";

  button.addEventListener("click", (eventbtn) => {
    eventbtn.target.parentElement.remove();
  });

  listitem.appendChild(span);
  listitem.appendChild(button);
  listcontainer.appendChild(listitem);

  state.inputvalue = "";
  inputform.value = "";
});
