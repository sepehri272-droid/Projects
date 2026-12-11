const title = document.querySelector("h1");
const nameinput = document.querySelector("#name");
const ageinput = document.querySelector("#age");
const btn = document.querySelector("#btn");

nameinput.addEventListener("change", (e) => {
  console.log(e.target.value);
});
