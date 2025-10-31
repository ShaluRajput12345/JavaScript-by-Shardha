// async function greet() {
//    throw "some error"

// }
// console.log(greet());

function getnum(){
    return new Promise ((resolve, rejected) =>{
        setTimeout( () => {
        let num = Math.floor(Math.random()*10)+1;
        console.log(num);
        resolve();
    }, 1000);
    });
}
async function demo() {
    await getnum();
    await getnum();
    await getnum();
}
demo();

let h1=document.querySelector("h1");
function changecolor(color, delay){
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            h1.style.color=color;
            resolve("color changed");
        },delay);
    });
}

async function demo() {
    await changecolor("red",1000);
    await changecolor("green",1000);
    changecolor("yellow",1000);
}
demo();

let jsonsres = '{"fact":"A cat has the ability to rotate their ears 180 degrees,with the help of 32 muscles that they use to control them.","length":113}';
let valid = JSON.parse(jsonsres);
console.log(valid);

let student = {
    name:"shalu",
    marks: 95,
};
let jsonob = JSON.stringify(student);
console.log(jsonob);

let url = "https://catFact.ninja/fact";
fetch(url);