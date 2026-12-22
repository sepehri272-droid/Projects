const btnEl = document.querySelector(".btn")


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
console.log(password , randomNum);



}

