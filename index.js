// console.log('Hello');
// console.log('hii');
// window.alert("This is an alert!");
// window.alert("I like pizza");
// document.getElementById("myH1").textContent="Hello";
// document.getElementById("myP").textContent="I like pizza";

// let gpa=8;
// gpa=gpa-2;
// let firstname="Bro";
// console.log(typeof gpa);
// console.log(`your first name is ${firstname}`);
// document.getElementById("myH1").textContent=`your first name is ${firstname}`;
// document.getElementById("myP").textContent=`Your gpa is ${gpa}`;


// let username;
// document.getElementById("mySubmit").onclick=function()
// {
//     username=document.getElementById("myText").value;
//     console.log(username);
//     document.getElementById("myH1").textContent=`Hello ${username}`
// }


// let pi=3.14;
// let radius;
// let circumference;
// pi=100;
// radius=window.prompt(`enter the radius of a circle`);
// radius=Number(radius);
// circumference=2*pi*radius;
// console.log(circumference);

// const PI=3.14;
// let radius;
// let circumference;
//PI=100; we cant change the value of constants once assigned
// radius=window.prompt(`enter the radius of a circle`);
// radius=Number(radius);
// circumference=2*PI*radius;
// console.log(circumference);


const PI=3.14;
let radius;
let circumference;
document.getElementById("mySubmit").onclick=function(){
    radius=document.getElementById("myText").value;
    radius=Number(radius);
    circumference=2*PI*radius;
    document.getElementById("myH3").textContent=circumference+'cm';

}