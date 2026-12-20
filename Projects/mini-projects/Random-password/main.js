const btnEl = document.querySelector(".btn");
const inputEl = document.querySelector(".input-pass");
const copyiconEl = document.querySelector(".copy-btn");
const alertcontainerEl = document.querySelector(".alert-container");

btnEl.addEventListener("click", () => {
  creatpassword();
});

copyiconEl.addEventListener("click", () => {
  copyPassword();

  if (inputEl.value) {
    alertcontainerEl.classList.remove("active");
    setTimeout(() => {
      alertcontainerEl.classList.add("active");
    }, 2000);
  }
});

function creatpassword() {
  const Character =
    "0123456789abcdefghijklmnopqrstuvwxtz!@#$%^&*()_+?:{}[]ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const passlength = 14;
  let password = "";

  for (let index = 0; index < passlength; index++) {
    const randomNum = Math.floor(Math.random() * Character.length);
    password += Character.substring(randomNum, randomNum + 1);
  }
  inputEl.value = password;
  alertcontainerEl.innerText = password + " copied!";
}

function copyPassword() {
  inputEl.select();
  inputEl.setSelectionRange(0, 9999);
  navigator.clipboard.writeText(inputEl.value);
}
