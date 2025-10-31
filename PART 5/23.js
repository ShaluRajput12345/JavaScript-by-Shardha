// lecture no 2 object literals
const student={
    name:"shalu",
    age:"21",
    marks:89.99,
    city:"lucknow",
    colors:["red","black"]
};
console.log("student",student);

const item={
    price:100.99,
    discount:50,
    colors:["red","black"]
}
// lecture 3 create post
const post={
    name:"shalu",
    content:"this is my first post",
    likes:150,
    reposts:5,
    tags:["@shalurajput","@college"],
    25:"masti"
}
const air={
    1:"a",
    2:"b",
    true:"c",
    null:"d",
    undefined:"e",
    3:5,
    name:"s"
}
console.log("air",air)
// object of object
const  classinfo={
    aman:{
        grade:"A+",
        city:"delhi"
    },
    shradha:{
        grad:"B",
        city:"Pune"
    },
    kajal:{
        grade:"C",
        city:"Mumbai"
    }
}
// array of object
const classinformation=[
    {
        name:"aman",
        grade:"A+",
        city:"delhi"
    },
    {
        name:"shradha",
        grade:"B+",
        city:"Pune"
    },
    {
        name:"kajal",
        grade:"C+",
        city:"Mumbai"
    }
]
console.log(classinformation[2].name)
console.log(classinformation)
console.log(classinformation[1].gender="female")
// Math object
console.log(Math.pow(3,2))
// lecture no 12 Guessing Game
const max=prompt("enter the maximum number");
// console.log(max)
const random=Math.floor(Math.random()*max)+1
// console.log(random)
let guess=prompt("Guess the number")
while(true){
    if(guess=="quit"){
        console.log("user quit")
        break;
    }
    if(guess==random){
        console.log("You are right! congrats! Random number was",random)
        break;
    }
    else if (guess<random){
        guess=prompt("Hint: Your guess was too small. please try again")
    }
    else{
        guess=prompt("Hint: Your guess was too large. please try again")
    }
}
// practice question
// qs no 1 creat a dice roll
const num=prompt("enter number between 1 to 6")
let rndm=Math.floor(Math.random()*6)+1
console.log("Your random number is ",rndm)
// qs no 2
const car={
    name:"BMW",
    color:"Blue",
    model:"new"
};
console.log(car["name"])
// qs no 3
const personinfo={
    name:"shradha",
    age:24,
    city:"Delhi"
}
console.log(personinfo)
personinfo.city="New York"
personinfo.country="United States"
console.log(personinfo)