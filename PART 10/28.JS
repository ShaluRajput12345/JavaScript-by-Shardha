// let btn=document.querySelector("button")
// btn.onclick=function(){
//     console.log("hello")
// } this is for single button
// here for multiple button
let btn=document.querySelectorAll("button")
for(b of btn){
    // b.onclick=say;
    // b.onclick=hay;
    // b.addEventListener("click", say);
    // b.addEventListener("click",hay);
    b.addEventListener("dblclick", function(){
        alert("i am double click");
    });
}
function hay(){
    alert("apna college")
}
function say(){
    console.log("hello")
    alert("how")
}
// for(b of btn){
//     b.onmouseenter=function(){
//         alert("you entered")
//     }
// }

// lecture 6
let btns=document.querySelector("button");
btns.addEventListener("click",function(e){
//   console.log(this);
//   alert(this)
//   console.dir(this)
//   console.log(this.innerText)
//   this.style.backgroundColor="blue"
console.log(event)
})
let h5= document.querySelector("h5");
let h4 = document.querySelector("h4");
let p = document.querySelector("p");
function getcolor(){
    this.style.backgroundColor = "pink";
}
h5.addEventListener("click",getcolor);
h4.addEventListener("click",getcolor);
p.addEventListener("click",getcolor);
// lecture 7 keyboard event
// let inp = document.querySelector("input");
// inp.addEventListener("keydown",function(e){
//     console.log("code=",e.code);
//     if(e.code=="keyU"){
//         console.log("character moves forward/up")
//     }
//     else if(e.code=="keyD"){
//         console.log("character moves background")
//     }
//     else if(e.code=="keyL"){
//         console.log("character moves left")
//     }
//     else if(e.code=="keyR"){
//         console.log("character moves right")
//     }
// })

// form event
let f = document.querySelector("form");
f.addEventListener("submit",function(){
    event.preventDefault();

    // console.dir(f)
    // let user = this.elements[0];
    // console.log(user.value)
    // console.log(f.elements)
    // console.log(f.elements[0])

//  console.log("form submitted");

// let inpt = document.querySelector("input");
// console.dir(inpt);
// console.log(inpt.value);
});
let u=document.querySelector("#user");
u.addEventListener("change",function(){
    console.log("change event");
    console.log("final value=",u.value);
})

u.addEventListener("input",function(){
    console.log("input event");
    console.log("final value=",u.value);
})
let bs=document.querySelector("button");
bs.addEventListener("click",function(){
    this.style.backgroundColor="green"
});

