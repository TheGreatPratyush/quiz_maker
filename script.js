let add= document.getElementById("add")
let cardcontainer=document.getElementById("cards-container")
add.addEventListener("click",function(){
    let div = document.createElement("div")
    let question=document.getElementById("question")
    let o1=document.getElementById("o1")
    let o2=document.getElementById("o2")
    let o3=document.getElementById("o3")
    let o4=document.getElementById("o4")
    div.innerHTML=`<b>Q<b> ${question.value}<br><br>
    A. ${o1.value}<br><br>
    B. ${o2.value}<br><br>
    C. ${o3.value}<br><br>
    D. ${o4.value}<br><br>`
    div.className="quiz-card"
    let remove=document.createElement("button")
    remove.innerHTML="Remove"
    remove.className="btn"
    div.appendChild(remove)
    cardcontainer.appendChild(div)
    remove.addEventListener("click",function(){
        div.style.display="none"
    })
    
})
// div.style.border="1px solid green"
// div.style.height="200px"
// div.style.width="200px"
// div.style.display="flex"
// div.style.alignItems="center"
// div.style.justifyContent="center"
// div.style.margin="30px"