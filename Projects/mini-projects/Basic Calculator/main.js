const btnEl = document.querySelectorAll("button")
const inputEl = document.querySelector("#result")

for (let index = 0; index < btnEl.length; index ++ ){
    btnEl[index].addEventListener("click", () => {
        const buttonvalue = btnEl[index].textContent; 
        if (buttonvalue === "C") {
            clear();
        } else if (buttonvalue === "=") {
            calculateresult()
        } else {
            appendvalue(buttonvalue)
        }
})
}


function clear() {
    inputEl.value = ""
}

function calculateresult() {
      inputEl.value = eval( inputEl.value)
}

function appendvalue(buttonvalue) {
    inputEl.value += buttonvalue
}