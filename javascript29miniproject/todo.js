let inp=document.querySelector("input");
let btn=document.querySelector("button");
let ul=document.querySelector("ul");

btn.addEventListener("click",function(){
    let item=document.createElement("li");
    item.innerText=inp.value;
    let delbtn=document.createElement("button");
    delbtn.innerText="Delete";
    delbtn.classList.add("delete")
    item.appendChild(delbtn);

    ul.appendChild(item)
    inp.value="" //this is used to remove bydeafautl input value
    
});

ul.addEventListener("click",function(event){
    //console.log(event.target); //target help to identify which one is click like- p,btn,ul,etc
    // console.dir(event.target);
    //console.dir(event.target.nodeName); //in this nodename give type of nodename like button etc
    if(event.target.nodeName=="BUTTON"){
        let listItem = event.target.parentElement;
        listItem.remove();
    }
})
