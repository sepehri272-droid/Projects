const inputEl = document.querySelector(".input-pass")
const iconEl = document.querySelector(".copy-btn")
const alertcontainerEl = document.querySelector(".alert-container")
const btnEl = document.querySelector(".btn")












btnEl.addEventListener("click", () => {

  creatpassword()
})

function creatpassword() {
const Characters = "0123456789abcdefghijklmnopqrstuvwxtz!@#$%^&*()_+?:{}[]ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const passlenght = 14
 let password = ""

  for (let index = 0; index < passlenght; index++){
    const randomNum = Math.floor(Math.random() * Characters.length)
    password += Characters.substring(randomNum, randomNum + 1 )
  }
  inputEl.value = password;
  alertcontainerEl.innerText = password + "   copied!   ";
}




iconEl.addEventListener("click", () => {
  copyPassword();

  if (inputEl.value) {
    alertcontainerEl.classList.remove("active")
    setTimeout(() => {
      alertcontainerEl.classList.add("active")
    }, 2000)
  }
  
});

function copyPassword() {
  inputEl.setSelectionRange(0, 9999);
  navigator.clipboard.writeText(inputEl.value)
}