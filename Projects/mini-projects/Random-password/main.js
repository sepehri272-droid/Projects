const btnEl = document.querySelector(".btn")
const inputEl  = document.querySelector(".input-pass")
const iconEl  = document.querySelector(".copy-btn")
const alertEl  = document.querySelector(".alert-container")


<<<<<<< HEAD










btnEl.addEventListener("click", () => {

  creatpassword()
=======
btnEl.addEventListener("click", ()=> {
  creatpassword();
>>>>>>> dcfb3a90eabbf16a369fd66ff4d757c4cbc5dda0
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

<<<<<<< HEAD



=======
>>>>>>> dcfb3a90eabbf16a369fd66ff4d757c4cbc5dda0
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
