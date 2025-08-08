const text1=document.getElementById("text1");
const text2=document.getElementById("text2");
const text3=document.getElementById("text3");
const text4=document.getElementById("text4");
const text5=document.getElementById("text5");
const text6=document.getElementById("text6");
const text7=document.getElementById("text7");
const text8=document.getElementById("text8");
const myButton = document.getElementById("myButton");
const label2 = document.getElementById("label2");
let mathsCredit=3;
let dbmsCredit=4;
let javaCredit=4;
let AdaCredit=3;
let bioCredit=2;
let adalabCredit=1;
let latexCredit=1;
let uhvCredit=1;
let sgpa;

function convertMarksToGradePoint(marks){
    if(marks>=90) return 10;
    else if(marks>=80) return 9;
    else if(marks>=70) return 8;
    else if(marks>=60) return 7;
    else if(marks>=50) return 6;
    else if(marks>=45) return 5;
    else if(marks>=40) return 4;
    else return 0;
}
myButton.onclick=function(){
    const marks1=Number(text1.value);
    const marks2=Number(text2.value);
    const marks3=Number(text3.value);
    const marks4=Number(text4.value);
    const marks5=Number(text5.value);
    const marks6=Number(text6.value);
    const marks7=Number(text7.value);
    const marks8=Number(text8.value);

    const gp1=convertMarksToGradePoint(marks1);
    const gp2=convertMarksToGradePoint(marks2);
    const gp3=convertMarksToGradePoint(marks3);
    const gp4=convertMarksToGradePoint(marks4);
    const gp5=convertMarksToGradePoint(marks5);
    const gp6=convertMarksToGradePoint(marks6);
    const gp7=convertMarksToGradePoint(marks7);
    const gp8=convertMarksToGradePoint(marks8);

    const totalCredits=mathsCredit + dbmsCredit + javaCredit + AdaCredit + bioCredit + adalabCredit + latexCredit + uhvCredit;
    
   sgpa=(gp1*mathsCredit+gp2*dbmsCredit+gp3*javaCredit+gp4 * AdaCredit +gp5 * bioCredit + gp6 * uhvCredit + gp7 * adalabCredit +gp8 * latexCredit)/totalCredits;
    label2.textContent=`Your Sgpa is ${sgpa}`;
}