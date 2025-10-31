// let smallimg=document.getElementsByClassName("oldimg");
// for (let i=0; i<smallimg.length;i++){
//     console.dir(smallimg[i]);
//     console.dir(smallimg[i].src);
// }
// // let smallimgs=document.getElementsByClassName("oldimg");
// // for (let i=0; i<smallimgs.length;i++){
// //     smallimgs[i].src="c:\Users\hp\Desktop\hello\im.jpg";
// //     console.log(`value of ${i} is changed`);
// // }
// console.log(document.getElementsByTagName("P"));
// console.dir(document.querySelector("#mainimg"))
// console.log(document.querySelector("#mainimg"))
// console.dir(document.querySelector("div a"))
// console.log(document.querySelector("div a"))
// console.log("now we use queryselectorall")
// console.log(document.querySelectorAll("div a"))
// // lecture 11
// let links=document.querySelectorAll('.box a');
// // for (let i=0; i<links.length; i++){
// // links[i].style.color="green"
// // }
// // or second way
// for(l of links){
//     l.style.color="red"
// }
// pratice question
// qs 1
let para1=document.createElement("p");
para1.innerText="I AM RED"
let b=document.querySelector("body")
b.append(para1)
para1.classList.add("r")
// q2
let h=document.createElement("h3")
h.innerText="I AM A BLUE H3"
document.querySelector("body").append(h)
h.classList.add("b")
// q3
let d=document.createElement("div")
let h1=document.createElement("h1")
let para2=document.createElement("p");
h1.innerText="I AM IN A DIV"
para2.innerText="ME TOO!"
d.append(h1)
d.append(para2)
document.querySelector("body").append(d)
d.classList.add("d")
// practice pdf
// p1
let btn=document.createElement("button")
let inp=document.createElement("input")
btn.innerText="click me"
let bd=document.querySelector("body")
bd.append(btn)
bd.append(inp)
// q2
inp.setAttribute("placeholder","username")
btn.setAttribute("id","btn")
// q3
let B=document.querySelector("btn")
btn.style.backgroundColor="blue"
btn.style.color="white"
// q4
let h2=document.createElement("h2")
h2.innerHTML="<u>DOM Practice</u>"
document.querySelector("body").append(h2)
// q5
let pa=document.createElement("p")
pa.innerHTML="Apna college <b>delta</b> practice"
document.querySelector("body").append(pa)