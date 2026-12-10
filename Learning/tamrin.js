const title = document.querySelector("h1")
const btn = document.querySelector(".btn")


btn.addEventListener("click" , ()=>{
    console.log("hello")
    title.textContent = "ALi"
    title.style.backgroundColor = "black"
    title.style.color = "white"
})

title.addEventListener("click" , ()=>{
    btn.style.padding = "10px  20px"
})