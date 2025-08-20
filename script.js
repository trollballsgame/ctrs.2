//THE FUNCTIONS AND VARIABLES HAHAHAH\\

function gebqs (selector) {
    return document.querySelector(selector)
}

const box = gebqs("#box")
const text = gebqs("#text")
const box2 = gebqs("#box2")
let level = 0

//CODING TIME HAHAHAHA\\

box2.addEventListener("click", () => {
    level = 0
    box.style.left = "500px"
    text.textContent = `welcome to ctrs2! begin by clicking that red square`
    box.style.top = "50px"
    box.style.animation = "none"
    box.style.width = "20px"
    box.style.height = "20px"
    level++
})

box.addEventListener("click", () => {
    if(level === 0){
        box.style.left = "500px"
        text.textContent = `welcome to ctrs2! begin by clicking that red square`
        box.style.top = "50px"
        level++
    } else if (level === 1) {
        box.style.width = "45px"
        box.style.height = "45px"
        text.textContent = "ok now the cube is moving"
        box.style.left = "500px"
        box.style.top = "200px"
        box.style.animation = "leftright infinite 3s ease-in-out"
        level++
    } else if (level === 2) {
        text.textContent = "oh no the evil blue cubes"
        box2.style.display = "inline-block"
        box.style.animation = "topdown infinite 5s ease-in-out"
        level++
    } else if (level === 3) {
        box.style.width = "5px"
        box.style.height = "5px"
        text.textContent = "try find it"
        box.style.animation = "none"
        box2.style.display = "none"
        box.style.left = Math.random() * window.innerWidth + "px"
        box.style.top = Math.random() * window.innerHeight + "px"  // Fixed typo and added ()
        level++
    } else if (level === 4) {
        document.body.style.backgroundColor = "maroon"
        box.style.width = "5px"
        box.style.height = "5px"
        text.textContent = "try find it 2"
        box.style.animation = "none"
        box2.style.display = "none"
        box.style.left = Math.random() * window.innerWidth + "px"
        box.style.top = Math.random() * window.innerHeight + "px"  // Fixed typo and added ()
        level++
    } else if (level === 5) {
        box.style.animation = "none"
        text.textContent = "you win! click the red square to reset"
        box.style.left = "500px"
        level++
    } else if (level === 6) {
        level = 0
        box.style.left = "500px"
        text.textContent = `welcome to ctrs2! begin by clicking that red square`
        box.style.top = "50px"
        box.style.animation = "none"
        box.style.width = "20px"
        box.style.height = "20px"
        box.style,backgroundColor = "red"
        level++
    }
})