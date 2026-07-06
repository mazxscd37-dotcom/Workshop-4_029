const btns = document.querySelectorAll("button");
btns.forEach(btn =>{
    btn.addEventListener("mouseover",()=>{
        document.body.style.backgroundColor = btn.textContent;
    });
});