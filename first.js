let userscore=0;
let compscore=0;
let choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const userscorepara=document.querySelector("#userscore");
const comptscorepara=document.querySelector("#compscore");

const gencompchoice=()=>{
    const options=["rock","paper","scissor"];
    const randidx= Math.floor(Math.random()*3);
    return options[randidx];
}
const draw=()=>{
    
    msg.innerText="Draw... Play again"
    msg.style.backgroundColor="black";
};
const showwinner=(userwin,userchoice,comptchoice)=>{
    if(userwin){
        userscore++;
        userscorepara.innerText=userscore;
        msg.innerText=`You Win!  your ${userchoice}  beats  ${comptchoice}`;
        msg.style.backgroundColor="green";
    } else{
        compscore++;
        comptscorepara.innerText=compscore;
        msg.innerText=`You Loose ${comptchoice}  beats your ${userchoice}`;
    
        msg.style.backgroundColor="red";
    }
}
let playgame=(userchoice)=>{
console.log("userchoice=",userchoice);
const comptchoice=gencompchoice();
console.log("compschoice=",comptchoice);
 
if(userchoice===comptchoice){
    draw();

}
else{
    let userwin=true;
    if(userchoice==="rock"){
    userwin= comptchoice==="paper"?false:true;
}
else if(userchoice==="paper") {
    userwin= comptchoice=="scissor"?false:true;
} else {
    userwin=comptchoice=="rock"?false:true;
} 

showwinner(userwin,userchoice,comptchoice);
}


};

choices.forEach((choice)=>{
   choice.addEventListener("click",()=>{
        const userchoice=choice.getAttribute("id");
        playgame(userchoice);
    })

});