const nameinput = document.querySelector("#name");
const ageinput = document.querySelector("#age");
const btn = document.querySelector("#btn");
const nametitle = document.querySelector("#nametitle");
const agetitle = document.querySelector("#agetitle");

const users = {
  name: "",
  age: "",
};

nameinput.addEventListener("change", (e) => {
  users.name = e.target.value;
});

ageinput.addEventListener("change", (e) => {
  users.age = e.target.value;
});

btn.addEventListener("click", () => {
  nameinput.textContent = `Name  : ${users.name}`;
  ageinput.textContent = `Age  : ${users.age}`;
});
