console.log("hello world");
a=2;
b=10;
console.log("sum=",a+b);
let pencilprice=10;
let erasorprice=5;
console.log("The total price is=",pencilprice+erasorprice,"Ruppees.");
// or
let output="The total price is="+ (pencilprice+erasorprice)+ " " +"Ruppees."
console.log(output);
// or
let outputa=`The total price is : ${pencilprice+erasorprice} Ruppees`;
console.log(outputa);
// or
console.log(`The total price is : ${pencilprice+erasorprice} Ruppees`);
let c=10;
let d=5;
let e="6";
console.log(c++);
console.log(++c);
console.log(+d);
console.log(c>d);
console.log(c<d);
console.log(c==d);
console.log(c!=d);
console.log(c!=e);
// to check type not value then use triple equal
console.log(e===d);
console.log("g"<"h")
// if statement
let age=21;
if (age>18){
    console.log("you can vote");
}
else{
    console.log("you can not give");
}
let firstname='shalu'
if(firstname=="shalu"){
    console.log(`welcome ${firstname}`)
}
// traffic   light
let color="red"
if (color=="red"){
    console.log("stop");
}
if (color=="green"){
    console.log("slow down")
}
if(color=="yellow"){
    console.log("GO")
}
// else if statement
let old=42;
if (old>18){
    console.log("you are elder")
}
else if(old<18){
    console.log("you are young")
}
// multiple if 
let date=1;
if(date>2){
    console.log("no new year")
}
if (date<=1){
    console.log("new year")
}
if (date<=1){
    console.log("new year")
}
if (date<2){
    console.log("new year")
}
// multiple else if statement
let year=10;
if (year>18){
    console.log("you are elder")
}
else if(year<18){
    console.log("you are child")
}
else if(year<18){
    console.log("you are child")
}
else if(year<18){
    console.log("you are child")
}
// else statement
let color1="white"
if(color1==="red"){
    console.log("stop")
}
else if (color=="green"){
    console.log("slow down")
}
else if(color=="yellow"){
    console.log("GO")
}
else{
    console.log("traffic light is broken")
}
// practice questioon
let size="m"
if(size=="xl"){
    console.log("price is Rs.250")
}
else if(size=="l"){
    console.log("price is 200")
}
else if(size=="m"){
    console.log("price is 100")
}
else{
    console.log("price is 50")
}
// nested if else
let marks=33;
if (marks>=20){
    console.log("pass")
        if(marks>=25){
            console.log("Grade:A")
        }
        else{
            console.log("Grade:0")
        }
}
else{
    console.log("Better luck next time")
}
// logical operators
console.log(3>1 && 5>6)
console.log(9>=3 || 5>=3)
console.log((5>!6)) // console.log(!(5>6))
// practice questions
let str="bpple"
if(str.length>3&&str[0]=="a"){
    console.log("good string")
}
else{
    console.log("not a good string")
}
// truthy &falsy value
if (""){
    console.log("it has true value")
}
else{
    console.log("it has false value")
}
if(" "){
    console.log("it has true value")
}
if(" "){
    console.log("it has true value")
}
// switch statement
let color2="red"
switch(color2){
    case "red":
        console.log("stop")
    case "green":
        console.log("slow down")
    case "yellow":
        console.log("Go")
    default:
        console.log("broken light")
}
// switch statement by using break
let color3="yellow"
switch(color3){
    case "red":
        console.log("stop")
        break
    case "green":
        console.log("slow down")
        break
    case "yellow":
        console.log("Go")
        break
    default:
        console.log("broken light")
}
// practice qs
let day=5;
switch(day){
    case 1:
      console.log("Monday"); 
      break;
    case 2:
        console.log("tuesday"); 
        break;
    case 3:
        console.log("wednesday"); 
        break;
    case 4:
        console.log("thrusday"); 
        break;
    case 5:
        console.log("friday"); 
        break;
    case 6:
        console.log("saturday"); 
        break;
    case 7:
        console.log("sunday"); 
        break;
    default:
        console.log("wrong day")
}
// alert & prompts
// alert("something is wrong")
// alert()
// console.error("something is error");
// console.warn("you warn");

// prompt("enter your name");

// let enter=prompt("enter your name")
// console.log(enter);

// let firstname1=prompt("enter your first name");
// let lastname=prompt("enter last name");
// console.log("welcome",firstname1,lastname);

// let firstname1=prompt("enter your first name");
// let lastname=prompt("enter last name");
// let msg=`welcome ${firstname1+lastname}`;
// alert(msg)

// practice question
// qs 1.
let num=20;
if (num%10==0){
    console.log("good")
}
else{
    console.log("bad");
}

// qs 2
// let username=prompt("enter your name");
// let userage=prompt("enter your age");
// alert(`${username} is ${userage} years old.`);

// qs 3
let months=1;
switch(months){
    case 1:
        console.log("january, february, march");
        break;
    case 2:
        console.log("April, May, June");
        break;
    case 3:
        console.log("July, August, September");
        break;
    case 4:
        console.log("October, November, December")
        break;
    default:
        console.log("not months")
}

// qs 4.
let string="america";
if(string.length>5 && (string[0]=="a" || string[0]=="A")){
    console.log("golden")
}
else{
    console.log("not golden")
}

// qs 5.
let n1=10;
let n2=20;
let n3=30;
if (n1>n2){
    if(n2>n3){
        console.log(`${n2} is greater`);
    }
    else{
        console.log(`${n3} is greater`);
    }
}
else{
    if(n1>n3){
        console.log(`${n1} is greater`); 
    }
    else{
        console.log(`${n3} is greater`);
    }
}

// qs 6.
// some problem

