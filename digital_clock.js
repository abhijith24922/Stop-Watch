const start=document.getElementById("btna");
const stopp=document.getElementById("btnb");
const reset=document.getElementById("btnc");
let hour=document.getElementById("hour");
let min=document.getElementById("min");
let sec=document.getElementById("sec");
let s=0,m=0,h=0;
let process=null;
function startproc()
{   
    s+=1;
    if(s==60)
    {
        m+=1;
        s=0;
        if(m==60)
        {
            h+=1;
            m=0;
            if(h==24)
            {
                h=0;
            }
        }
    }
    sec.textContent=s.toString().padStart(2,"0");
    min.textContent=m.toString().padStart(2,"0");
    hour.textContent=h.toString().padStart(2,"0");
}

start.onclick=function(){
    if(process==null)
    {
        process=setInterval(startproc,1000);
    }
}

stopp.onclick=function(){
clearInterval(process);
process=null;
}

reset.onclick=function()
{
    h=m=s=0;
    clearInterval(process);
    process=null;
    sec.textContent="00";
    min.textContent="00";
    hour.textContent="00";
}

let ball=document.getElementById("ball");
let main_box=document.getElementById("main_box");
let ball_box=document.getElementById("bw_box");
let btns=document.getElementsByClassName("btn");
let digits=document.getElementsByClassName("digit");
let light="night";
ball.onclick=function()
{
    if(light=="night")
    {
        light="day";
        document.body.style.background="black";
        main_box.style.background="black";
        main_box.style.border="2px solid white";
        main_box.style.boxShadow="1px 1px 30px 3px white";
        ball_box.style.background="rgb(255, 255, 255)";
        ball_box.style.transitionDuration="1.5s";
        ball.style.marginLeft="40px";
        ball.style.background="rgb(0, 0, 0)";
        ball.style.transitionDuration="1.5s";
        for(let btn of btns)
        {
            btn.style.background="white";
            btn.style.color="black";
        }
        for(let digit of digits)
        {
            digit.style.color="white";
        }
    }
    else
    {
        light="night";
        document.body.style.background="white";
        main_box.style.background="white";
        main_box.style.border="2px solid black";
        main_box.style.boxShadow="3px 3px 30px 5px black";
        ball_box.style.background="black";
        ball_box.style.transitionDuration="1.5s";
        ball.style.marginLeft="0px";
        ball.style.background="rgb(255, 255, 255)";
        ball.style.transitionDuration="1.5s";
        for(let btn of btns)
        {
            btn.style.background="black";
            btn.style.color="white";
        }
        for(let digit of digits)
        {
            digit.style.color="black";
        }
    }
}
