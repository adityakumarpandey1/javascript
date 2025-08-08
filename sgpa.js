const text1=document.getElementById("text1");
const text2=document.getElementById("text2");
const text3=document.getElementById("text3");
const text4=document.getElementById("text4");
const text5=document.getElementById("text5");
const text6=document.getElementById("text6");
const text7=document.getElementById("text7");
const text8=document.getElementById("text8");
let mathsCredit=3;
let dbmsCredit=4;
let javaCredit=4;
let AdaCredit=3;
let bioCredit=2;
let adalabCredit=1;
let latexCredit=1;
let uhvCredit=1;
let sgpa;
myButton.onclick=function(){
    sgpa=(Number(text1.value)*mathsCredit+Number(text2.value)*dbmsCredit+Number(text3.value)*javaCredit+Number(text4.value)*AdaCredit+Number(text5.value)*bioCredit+Number(text6.value)*uhvCredit+Number(text7.value)*adalabCredit+Number(text8.value)*latexCredit)/19;
    label2.textContent=sgpa;
}