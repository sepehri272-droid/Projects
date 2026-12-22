const btnEl = document.querySelector(".btn")
const inputEl  = document.querySelector(".input-pass")
const iconEl  = document.querySelector(".copy-btn")
const alertEl  = document.querySelector(".alert-container")


btnEl.addEventListener("click", ()=> {
  creatpassword();
})

function creatpassword() {
  const characters =     "0123456789abcdefghijklmnopqrstuvwxtz!@#$%^&*()_+?:{}[]ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const passlength = 14
  password = ""
   for (let index = 0; index < passlength; index++) {
    randomNum = Math.random() * characters.length
password += characters.substring(randomNum , randomNum + 1)    
   }
  inputEl.value = password
  alertEl.innerText = password + " copied!"
}

iconEl.addEventListener("click", () => {
  copypassword();

  if (inputEl.value) {
    alertEl.classList.remove("active")
    setTimeout(() => {
      alertEl.classList.add("active")
    }, 2000)
}
})

function copypassword() {
  inputEl.setSelectionRange(0, 999)
  navigator.clipboard.writeText(inputEl.value)
 }
