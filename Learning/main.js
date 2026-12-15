const nametitle = document.querySelector("#nameTitle");
const agetitle = document.querySelector("#ageTitle");
const nameinput = document.querySelector("#nameinput");
const ageinput = document.querySelector("#ageinput");
const btn = document.querySelector("#btn");

const user = {
  name: "",
  age: "",
};

nameinput.addEventListener("change", (e) => {
  user.name = e.target.value;
});

ageinput.addEventListener("change", (e) => {
  user.age = e.target.value;
});

btn.addEventListener("click", () => {
  nametitle.textContent = `Name: ${user.name}`;
  agetitle.textContent = `Age: ${user.age}`;
});
