// lecture no1
for (let i=1; i<=10; i++){
    console.log(i);
}
// lecture no2
for(let i=10;i>=1;i-=3){
    console.log(i);
}
// lecture no3 print odd number (1 to 15)
console.log("odd number")
for(let i=1; i<=15; i++){
    if(i%2!=0){
        console.log(i)
    }
}
// lecture no4 print even number
console.log("even number")
for(let i=2; i<=10; i+=2){
    console.log(i)
}
// lectur no6 table for 5
console.log("multiplication tabel")
for(let i=5; i<=50; i+=5){
    console.log(i)
}
// by user
// console.log("by user multiplication")
// let n=prompt("enter any number")
// no=parseInt(n)
// for(let i=no; i<=no*10; i+=no){
//     console.log(i)
// }
// lecture no 7
console.log("print j")
for(let i=1;i<=3;i++){
    console.log(`outer loop ${i}`)
    for(let j=1;j<=3;j++){
        console.log(j);
    }
}
console.log("print i")
for(let i=1;i<=3;i++){
    console.log(`outer loop ${i}`)
    for(let j=1;j<=3;j++){
        console.log(i);
    }
}
// lecture no8
console.log("while loop")
let i=5;
while(i<=50){
    console.log(i);
    i=i+5;
}
// letcure no9 Favorite movie
// let Favorite_movie="avatar"
// let guess=prompt("guess my favourite movie")
// while((Favorite_movie!=guess)&&(guess!="quit")){
//     guess=prompt("wrong guess. Please try again")
// }
// if(guess==Favorite_movie){
//     console.log("congrats!")
// }
// else{
//     console.log("you quit")
// }
// lecture no 10 break keyword
i=1
while(i<=5){
    if(i==3){
        break;
    }
    console.log(i)
    i++
}
// lecture no 11
let fruits=["mango","apple","litchi","orange","banana","guava"]
for(let i=0;i<fruits.length;i++){
    console.log(i,fruits[i])
}
console.log("odd no fruits")
for(let i=1;i<fruits.length;i+=2){
    console.log(i,fruits[i])
}
console.log("even no fruits")
for(let i=0;i<fruits.length;i+=2){
    console.log(i,fruits[i])
}
console.log("reever order fruits")
for(let i=fruits.length-1;i>=0;i--){
    console.log(i,fruits[i])
}
// lecture no12 loops with nested array
let hero=[["ironman","spiderman","thor"],["superman","wonder woman","flash"]]
for(let i=0; i<hero.length; i++){
    console.log(i,hero[i]);
    for(j=0;j<hero[i].length;j++){
        console.log(`j=${j},${hero[i][j]}`)
    }
}
// lecture no 13 for of loop
let fruits1=["mango","apple","litchi","orange","banana","guava"]
for(i of fruits1){
    console.log(i)
}
for(i of "apnacollege"){
    console.log(i)
}  
// lecture no 14 nested for of loop
let hero1=[["ironman","spiderman","thor"],["superman","wonder woman","flash"]]
for(list of hero1){
    console.log(list)
    for(hero1 of list){
        console.log(hero1)
    }
}
// to do app
// let todo=[];
// let req=prompt("please enter");
// while(true){
//     if(req=="quit"){
//         console.log("quitting app");
//         break;
//     }
//     if(req=="list"){
//         console.log("-------------------");
//         for(i=0;i<todo.length;i++){
//             console.log(i,todo[i]);
//         } 
//         console.log("-------------------");
//     }
//     else if(req=="add"){
//         let task=prompt("please enter the task you want to add")
//         todo.push(task);
//         console.log("task added");
//     }
//     else if(req=="delete"){
//         let idx=prompt("enter the index number you want to delete");
//         todo.splice(idx,1);
//         console.log("task delted");
//     }
//     else{
//         console.log("wrong request")
//     }
//         req=prompt("please enter");
// }

// practice qs
// qs1
let arr = [1, 2, 3, 4, 5, 6, 2, 3] 
let num=2
// arr.splice(1,1)
// console.log(arr)
// or
for(i=0;i<arr.length;i++){
    if(arr[i]==num){
        arr.splice(i,1)
    }
    console.log(arr)
}
// qs2
let number =287152;
let count=0;
let copy=number;
while(copy>0){
    count++;
    copy=Math.floor(copy/10);
}
console.log(count);
// qs 3
// let numbers =287152;
// sum=0;
// while(numbers>0){
//     rem=number%10;
//     sum=sum+rem;
//     quotient=numbers/10;
//     console.log("sum=",sum)
// }
// qs 4
// let n=prompt("enter any number");
// f=1;
// while(n>0){
//     f=f*n;
//     f=f+1;
//     console.log("factorial=",f)
// }
// qs 5
