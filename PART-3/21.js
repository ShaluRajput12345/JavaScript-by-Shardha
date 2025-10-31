// let msg="   he  l   lo   "
// console.log(msg)
// // let password=prompt("enter your password");
// // console.log(password)
// // or
// // let password=prompt("enter your password");
// // console.log(password.trim)
// // or
// // let password=alert("enter your password");
// // let newpass=password.trim();
// // console.log(newpass);

// // uppercase and lowercase
// let msg1="Hello";
// let msg2="HELLO"
// console.log(msg1.toUpperCase(),msg2.toLowerCase());
// console.log(msg2.toLowerCase());

// // indexof methods
// let  str="i love coding";
// console.log(str.indexOf("love"));

// // method  chaining
// let  stri="     how   ";
// console.log(stri.toUpperCase().trim());

// // slice
// let str1="i love javascript"
// console.log(str1.slice(2,11))
// console.log(str1.slice(2,str1.length));
// console.log(str1.slice(2));
// console.log(str1.slice());
// console.log(str1.slice(0))
// console.log(str1.slice(-5,-2))
// console.log(str1.slice(-8))
// // replace
// let str2="I love to do coding"
// console.log(str2.replace("to do","doing"))
// // repeat
// let fruits="mango  "
// console.log(fruits.repeat(3))
// // practice questions
// // qs 1
// let mesg="practice!"
// console.log(mesg.trim().toUpperCase())
// // qs2
// let name1="apanacollege"
// console.log(name1.slice(5).replace("l","t").replace("l","t"))
// // Array data Structure
// let students=["ritu","shalu"]
// console.log(students.length,students[1],typeof students)
// let info=["hello",25,"how","why"]
// console.log(info)
// let empty=[]
// console.log(empty)
// console.log(info[0][4])
// console.log(info[0].length)
// let fruit=["banana","papaya","apple"]
// // console.log(fruit)
// fruit[0]="pea"
// console.log(fruit[0],fruit)
// fruit[1]="ok"
// console.log(fruit)
// // array methods
// let a=["a","b","c"]
// console.log(a.push(25),a)
// b=a.push("hii")
// console.log(a)
// b=a.pop()
// console.log(a,b)
// console.log(b)
// b=a.shift()
// console.log(a,b)
// console.log(b)
// // indexof & includes
// console.log(a.indexOf("b"))
// console.log(a.includes("b"))
// // concat & Reverse
// let primary=["red","blue","green"];
// let secondary=["black","white","purple"]
// console.log(primary.concat(secondary))
// console.log(secondary.concat(primary))
// h=primary.concat(secondary)
// console.log(h)
// console.log(primary.reverse())
// console.log(primary.reverse())
// console.log(primary.slice(2))
// console.log(primary.slice())
// console.log(primary.slice(0,2))
// console.log(secondary.slice(1))
// console.log(secondary.slice(secondary.length-1))
// // splice method
// console.log(secondary.slice(-2))
// console.log(secondary.splice(1,1))
// console.log(secondary.splice(1,0,"brinjal","lemon"))
// // sort array
// let Arr=[100,20,0,"boy","apple"]
// console.log(Arr.sort());
// let num=[25,16,4,49,36,91]
// console.log(num.sort())
// // practice qs
// let start=["january","july","march","august"]
// console.log(start.splice(0,2,"july","june"))
// console.log(start)
// // q2
// let language=["c","c++","html","javascript","python","java"]
// console.log(language.indexOf("javascript"))
// console.log(language.reverse())
// console.log(language.indexOf("javascript"))
// // array referrence
// let arr=["a","b","c"]
// let arrcopy=arr
// console.log(arr==arrcopy);
// // constant

// const ay=[1,3,4]
// console.log(ay)
// // tic-toe game state
// let row1=[["X",null,"O"],[null,"X",null],["O",null,"X"]]
// console.log(row1)
// // console.log(row1[0][1]="O")
// // console.log(row1)
// // practice qs
// // qs1
// let no=[7,9,0,-2]
// let n=3
// console.log(no.slice(0,3))
// // qs2
// console.log(no.slice(no.length-n))
// // qs3
// // let string=prompt("enter string")
// // if(string.length==0){
// //     console.log("blank")
// // }
// // else{
// //     console.log("not blank")

// // }
// // qs4
// let char="HELLO easy"
// if(char[6]==char[6].toLowerCase()){
//     console.log("character is lowercase")
// }
// else{
//     console.log("character is not lowercase")
// }
// // qs6
// let element="hello how are you"
// if(element.includes("zu")){
//     console.log("present")
// }
// else{
//     console.log("not present")
// }
// let space=prompt("enter string")
// console.log(`original string = ${space}`)
// console.log(`without space = ${space.trim()}`)

// let ob1 = {1:"a", 2:"b" , 3:"c"};
// let ob2 = {4:"a", 5:"b" , 6:"c"};
// console.log(Object.assign(ob1,ob2));
// let {6:six} = ob2;
// console.log(six);

// function obb(val1,val,...n){
//     return n;
// }
// console.log(obb(200,300,400,500,600));

let btns = document.querySelectorAll(".button");
let box = document.querySelector("body");

btns.forEach(()=>{
    console.log("hhel");
    addEventListener("click", (e) =>{
        if(e.target.id==="yellow"){
            body.style.backgroundColor = "yellow";
        }
    })
})
