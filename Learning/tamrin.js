const title = document.querySelector("h1")
const btn = document.querySelector(".btn")


// btn.addEventListener("click" , ()=>{
//     console.log("hello")
//     title.textContent = "ALi"
//     title.style.backgroundColor = "black"
//     title.style.color = "white"
// })

// title.addEventListener("click" , ()=>{
//     btn.style.padding = "10px  20px"
// })

title.addEventListener("click" , ()=>{
    btn.style.color = "white"
    btn.style.backgroundColor = "black"
    btn.style.padding = ("10px 20px")
})

btn.addEventListener("click", ()=>{
    title.textContent = "Yazdan"
    title.color= "white"
    title.backgroundColor = "black"
})