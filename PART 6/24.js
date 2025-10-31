function hello() {
    console.log("Hello");
}
hello();
hello();
hello();

function print1to5(){
    for(let i=1;i<=5;i++){
        console.log(i)
    }
}
print1to5();
function rolldice(){
    let dice=Math.floor(Math.random()*6)+1
    console.log(dice)
}
rolldice();
// function with arguments
function printname(name,Class){
    console.log(name,Class)
    console.log(`${name} and class is ${Class}`)
}
printname("shalu","2 year");
printname("ritu")

function sum(a=10,b=20){
    console.log(`sum of a and b is ${a+b}`)
}
sum();
// average
function avg(a,b,c){
    console.log(`average of all number are ${(a+b+c)/3}`)
}
avg(10,20,30);
// Multiplication table
function printtable(n){
    for(let i=1; i<=10; i++){
    console.log(`table is  ${n} X ${i} = ${n*i}`)
}
}
printtable(2);
// return
function Sum(a,b){
    return a+b
}
console.log(Sum(1,4))
console.log(Sum(Sum(1,4),3))

function checkadult(age){
    if(age>=18){
        return "Adult"
    }
    else{
        return "not Adult"
    }
}
console.log(checkadult(20))
// practice sum of n number
function sumofn(n){
    sum=0;
    for(let i=1; i<=n; i++){
        sum=sum+i
    }
    // console.log("sum of n number is",sum)
    return sum;
}
console.log(sumofn(4))
// practice sum of array string
let str=["Hello","how","are","you","?"]
function strsum(str){
    let stingsum="";
    for (let i=0;i<str.length;i++){
        stingsum=stingsum+str[i]+" ";
    }
    return stingsum;
}
console.log(strsum(str))
// scope
let sums=54;   // global scope
function calcsum(a,b){
    let sums=a+b   // function scope
    console.log(sums)
}
calcsum(2,4)
// use of function scope outise of function so that come error
function calcsum1(a,b){
    let sum1=a+b
}
calcsum1(2,4)
// console.log(sum1)

// lecture no 11 block scope
// {
//     const a=20;
// }
// console.log(a)
for (let i=1; i<=2; i++){
    console.log(i)
}
// console.log(i) this is out of the block
// lecture no 12 lexical scope
function outerfun(){
    let x=5;
    let y=6;
    function innerfun(){
        let a=10;
        console.log(x);
        console.log(y);
    }
    innerfun()
    // console.log(a) error come a is not defined
}
outerfun();
function outerfun1(){
    function innerfun1(){
        console.log(x);
        console.log(y);
    }
    let x=5;
    let y=6;
    innerfun1()
}
outerfun1();
// practice qs lecture 13
let greet="Hello"
function changegreet(){
    let greet="namaste"
    console.log(greet);
    function innergreet(){
        console.log(greet);
    }
    innergreet();
}
console.log(greet)
changegreet();
// lecture 14 function expression
let add=function(a,b){
    return a+b
}
console.log(add(1,2)) 
// lecture 15 higher order functions
function multiplegreet(func,count){
    for(let i=1; i<=count; i++){
        func();
    }
}
let greets=function(){
    console.log("hello");
}
multiplegreet(greets,5);
multiplegreet(function() {console.log("namaste")},100)
// higher order functions (Returns)
function oddeventest(request){
    if(request=="odd"){
        return function(n){
            console.log(!(n%2==0));
        }
    }
    else if(request=="even"){
        return function(n){
            console.log(n%2==0);
        }   
    }
}
let request="odd"
console.log(oddeventest(request))
// lecture 17 Methods
const calculator={
    add: function(a,b){
        return a+b;
    },
    sub: function(a,b){
        return a-b;
    },
    mul: function(a,b){
        return a*b;
    }
};
// or
const calculator1={
    add(a,b){
        return a+b;
    },
    sub(a,b){
        return a-b;
    },
    mul(a,b){
        return a*b;
    }
};
// prctice qs lecture 18
// qs no 1
function num(a){
    return a+1;
}
console.log(num(5))
// qs no 2
function unique(str){
    let st={}
    for(let i=0; i<str.length; i++){
        let char=str[i];
        if(str.indexof(char)===str.lastIndexof(char)){
            st+=char;
        }
    }
    return st;
}
let a="abcdabcdefgghh";
let special=
unique(a);
console.log(special)

// qs3
let country=["Austrila","Germany","United States of America"]
let largest=""
for(let i=0; i<country.length; i++){
    if(largest.length<country[i].length){
        largest=country[i]    
    }   
}
console.log(largest)
