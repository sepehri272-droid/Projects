const list = document.querySelector(".list")
const btn = document.querySelector(".btn")

btn.addEventListener("click" , ()=>{
    const item = document.createElement("li")
    item.textContent= "yazdan"
    item.style.fontSize= "30px"
    list.appendChild(item)
})
