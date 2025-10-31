// lecture 1 forEach 
let arr=[1,2,3,45,6]
// let print = function(a){
//     console.log(a)
// }
// arr.forEach(print)

// or
// arr.forEach(function(i){
//     console.log(i)
// })

// or by using arrow function
arr.forEach((i)=>{
    console.log(i)
})
// using object under array
let arrr=[{
    name:"sohan",
    marks:100
}, {
    name:"rohan",
    marks:300
}, {
    name:"mohan",
    marks:200
}]
// arrr.forEach((student)=>{
//     console.log(student)
//     console.log(student.marks)
//     console.log(student.name)
// })
// or
// arrr.forEach(function(student){
//     console.log(student)
//     console.log(student.marks)
//     console.log(student.name) 
// })
let a=function(student){
    console.log(student)
    console.log(student.marks)
    console.log(student.name) 
}
arrr.forEach(a)
// for addition
let summ=0;
let num=[1,2,3]
num.forEach((i)=>{     
    summ=summ+i
})
// or
// let abc=num.forEach((i)=>{
//     summ=summ+i
// })
// console.log(summ)
// or
// function add(i){
//     summ=summ+i
// }
// num.forEach(add)
// console.log(summ)

// lecture 2 map
let mul=[1,2,3]
let double=mul.map((i)=>{
    return i*2
})
console.log(double)
// by using arrow function
let stu=[{
    name:"sohan",
    marks:100
}, {
    name:"rohan",
    marks:300
}, {
    name:"mohan",
    marks:200
}]
let gpa=stu.map((i)=>{
console.log(i.marks/10)
}) 
// console.log(gpa)
// filter mehtod
let nums=[4,1,5,8,12,22,7]
let even=nums.filter((i)=>{
   console.log(i%2==0)
    // return a
})
// nums.filter((i)=>{
//     a=(i%2==0)
//     console.log(a)
// })
console.log("less")
let nu=[2,3,4,8,5]
let less=nu.filter((i)=>{
    console.log(i<5)
    return i<5
})
// lecture 3 every method and some method
console.log("every")
let ae=[2,4,6,7,9]
let ev=ae.every((i)=>{
    return i<18
})
console.log(ev)

const ages = [32, 33, 19, 40];
function checkAge(age) {
    return age > 18;
  }
let abcd=ages.every(checkAge)
console.log(abcd)
// lecture no 4 Reduce
let ar=[2,5,9,8,150]
// let max=-1;
// for( let i=0; i<ar.length; i++){
//     if(max<ar[i]){
//         max=ar[i]
//     }  
// }
// now by using reduce
let ans=ar.reduce((max,i)=>{
    if(max<i){
        return i;
    }else{
        return max;
    }
})
console.log(ans)
// lecture no 6 practice qs
let number=[10,20,30,40,60]
let mu=number.every((i)=>
    i%10==0
)
console.log(mu)
// find min number
// let answ=number.reduce((min,i)=>{
//     if(min<i){
//         return min;
//     }else{
//         return i
//     }
// })
// console.log(answ)
// under function
function searchmin(number){
    let answ=number.reduce((min,i)=>{
        if(min<i){
            return min;
        }else{
            return i
        }
    });
    return min;
}
// console.log(searchmin(number))
// lecture no 6
function ADD(a,b=2){
    return a+b;
}
console.log(ADD(4))
console.log(ADD(2,3))

function MUL(a=2,b){
    return a*b;
}
console.log(MUL(4,3))
console.log(MUL(4))
// lecture 8 spread
function myFunction(x, y, z) {
    return x+y+z
}
const args = [4, 1, 2];
console.log(myFunction(...args));
console.log(myFunction(args));
// console.log(myFunction(args));
// lecture 9
let ARR=[1,2,3,4]
let newARR=[...ARR]
console.log(newARR)
let char=[..."hello"]
console.log(char)
let ch=["how"]
console.log(...ch)
let odd=[1,3,5]
let eve=[4,6,2]
let oe=[...odd,...eve]
console.log(oe)
let o=[odd,eve]
console.log(o)
let str="hello"
console.log(...str)
// lecture no 10
const data={
    email:"@rajputsrkar",
    password:"abc"
};
let datacopy={...data,id:123,country:"India"}
console.log(datacopy)
// convert array into object
let AR=[1,2,3,"dfserewf","sdsd"]
let ob={...AR}
console.log(ob)
let d={..."hello"}
console.log(d)
// lecture no 11 Reset
function SUM(...arg){
    for (let i=0; i<arg.length; i++){
        console.log("you gave us:", arg[i])
    }
}
SUM(1,2,3,8)
SUM(10)
function min(a,b,c){
    console.log(arguments)
}
min(1,2,3)
// lecture no 12 Destructuring
let names=["tony","bruce","peter","hero"]
// let winner=names[0]
// let runnerup=names[1]
// let secondrunnerup=names[2]
let [win,runner,...other]=names;
console.log(win,runner,...other)
// lecture no 13 destructuring(object)
const students={
    name:"kiran",
    class:9,
    age:13,
    username:"kiran123",
    password:1234,
};
const{username,password}=students
console.log(username,password)
// practice questions
// qs1
let Ar=[1,2,3,4,5];
const Sum=(a)=>{
    console.log
}