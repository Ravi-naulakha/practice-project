var istatus= document.querySelector("h5")
var btn = document.querySelector("button")
var check=0

btn.addEventListener("click", function(){
    if(check==0){
        istatus.innerHTML = "Friends"
        istatus.style.color= "green"
        btn.style.backgroundColor = "#5a5a5aff"
        btn.innerHTML = "Following"
        check=1
    }
    else{
        istatus.innerHTML = "Stranger"
        istatus.style.color= "red"
        btn.style.backgroundColor = "rgb(28, 96, 255)"
        btn.innerHTML = "Follow"
        check=0
    }
})