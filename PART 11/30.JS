// function one(){
//     return 1;
// }
// function two(){
//     return one()+one();
// }
// function three(){
//     let ans=two()+one();
//     console.log(ans);
// }
// three();

// call back hell

// function database(data, success, failure){
//     let internetspeed = Math.floor(Math.random()*10)+1;
//     console.log("internetspeed = ",internetspeed);
//     if(internetspeed>4){
//         success();
//     }else{
//         failure();
//     }
// }

// database("apna college", ()=>{
//     console.log("success: data save");
//     database("hello world", ()=>{
//         console.log("success1: data sace");
//     }, ()=>{
//         console.log("failure1: weak connection");
//     })
// }, ()=>{
//     console.log("failure: weak connection");
// })


// function store(data){
//     return new Promise((resolve, reject)=>{
//         let internetspeed = Math.floor(Math.random()*10)+1;
//             console.log("internetspeed = ",internetspeed);
//             if(internetspeed>4){
//                 resolve("succes");
//             }else{
//                reject("failure");
//             }
//         });
// }

// store("hello")
// .then((reult)=>{
//     console.log("data1 was saved");
//     console.log("result of promise : ", reult);
//     console.log("fine");
// })
// .catch((eror)=>{
//     console.log("promise was rejected");
//     console.log("error of promise : ",eror);
// })


let h1=document.querySelector("h1");
function changecolor(color, delay){
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            h1.style.color=color;
            resolve("color changed");
        },delay);
    });
}

changecolor("red",1000)
.then(()=>{
    console.log("red color was completed");
    return changecolor("yellow",1000)
})
.then(()=>{
    console.log("yellow color was completed");
    return changecolor("green",1000)
})

