





let menu = document.getElementById('menu')
let aside = document.getElementById('aside')
let X = document.getElementById('X')
aside.style.display = "none"
menu.addEventListener("click", ()=>{
    aside.style.display = "block"
})

X.addEventListener("click", ()=>{
    aside.style.display = 'none'
})
