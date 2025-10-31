const student={
    name:"kajal",
    eng:10,
    math:50,
    phy:60,
    total: function(){
        let avg=(this.eng+this.math+this.phy)/3;
        console.log(`${this.name} got avg marks= ${avg}`)
    }
}
student.total()
const user={
    name:"priya",
    student:"second year",
    about:function(){
        console.log(`${this.name} is ${this.student} student`)
    }
}
user.about()
// lecture no 2 try and catch
// let a=10
try{
    console.log(a)
}
catch(err){
    console.log("error")
    console.log(err)
}
// lecture no 3
const sum=(a,b)=>{
    console.log(a+b)
}
sum(5,4)
const cube=(n)=>{
    return n**3
}
console.log(cube(4))   
// for single argument (without arguments)
const square=n=>{
    return n**2
}
console.log(square(4)) 
const wishes=(a)=>{
    console.log("hello",a)
}
wishes("a")
// wihout parameter
const wishe=()=>{
    return "wihout parmeter"
}
console.log(wishe())

let hello = "";
hello = function() {
  return "Hello World!";
}
console.log(hello())

let hell = "";
hell = () => {
  console.log("Hello World!2");
}
hell()
console.log(hell)

let hel4= "";
hel4= val => "Hye " + val
console.log(hel4("universal"))
console.log(hel4)
// implict arrow function
let myFunction = (a, b,c) => a * b*c;
console.log(myFunction(4, 5,2))

let div=(a,b)=> a/b;
console.log(div(2,4))
console.log(div(8,4))
let mul=(a,b,c)=>a*b*c*4
console.log(mul(1,2,3))
// setTimeout function
const myTimeout = setTimeout(myGreeting, 0);
function myGreeting(){
    console.log("happy Birthday")
}
console.log(myTimeout)

let timeout;
function Function() {
  timeout = setTimeout(alertFunc, 1000);
}
function alertFunc() {
  alert("Hello!");
  console.log("happy Birthday")
}
Function()

function openWin() {
    const myWindow = window.open("", "", "width=200, height=100");
    setTimeout(function() {myWindow.close()}, 3000);
  }

setTimeout(myFunc, 4000, "good", "girl");
function myFunc(p1, p2) {
  console.log(`sum = ${41*2}`);
  console.log(`Parameters: ${p1} ${p2}`)
}
// setInterval function
// let h=setInterval( ()=>{
//     console.log("apnacollege")
// },2000)

// setInterval(sums,2000,"shalu"," ")
// let e="shalu"
// function sums(a,b){
//     e=e+" "
//     console.log(`${e}`)
// }

// this with arrow function
const students={
    name:"Ram",
    marks:100,
    prop:this,  //global scope
    getname:function(){
        console.log(this)
        return this.name
    },
    getmarks: ()=>{
        console.log(this) //parent's scope
        return this.marks
    },
    getinfo1: function(){
        setTimeout(()=>{  //arrow function
            console.log(this) //here value of this is students object
        },1000)
    },
    getinfo2: function(){
        setTimeout( function() { //normal function
            console.log(this)   //here value of this is window
        },1000)
    }
}
//practice qs
// qs1
let sq=(n)=>n**2
console.log(sq(4))
// qs2
// let id=setInterval(function(){
//     console.log("Hello World")
// },2000)
// setTimeout(()=>{
//     clearInterval(id);
//     console.log("clear intrval run")
// },10000)

// practice qs
// qs1
let arr=[1,2,3,4,5,6]
const arrayaverage=(arr)=>{
    let sum=0;
    for (let i=0;i<arr.length;i++){
    // for(let i of arr)  {
    sum=sum+arr[i]
    }
    return sum/arr.length
}
console.log(arrayaverage(arr))
// qs2
const even=(n)=>{
    if(n%2==0){
        return "even"
    }
    else{
        return "odd"
    }
}
console.log(even(4))

// qs2
const aject={
    message:"hello,world!",
    logmessage(){
        console.log(this.message)
    }
};
console.log(aject.logmessage())
setTimeout(aject.logmessage,1000)