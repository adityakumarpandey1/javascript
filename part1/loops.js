// let sum=0;
// let count=1;
// while(count>0&&count<6)
// {
//     sum+=count;
//     count++;
// }
// console.log(sum);




// let arr=[];
// let count=5;
// while(count>0)
// {
//     arr.push(count);
//     count--;
// }
// console.log(arr);

//BROWSER:---------------
// let teaCollection=[];
// let teaType="";
// do{
//     teaType=prompt("enter your favourite tea type");
//     if(teaType.toLowerCase()!=="stop"){
//         teaCollection.push(teaType);
//     }
// }
// while(teaType.toLowerCase()!=="stop");
// console.log("Your tea collection:",teaCollection);




// let result=0;
// let num=0;
// do{
//     result+=num;
//     num+=1;
// }
// while(num<4);
// console.log(result);


// let arr=[2,4,6];
// let i;
// let newarr=[];
// for(i=0;i<arr.length;i++)
// {
//     newarr[i]=arr[i]*2;
// }
// console.log(newarr);





// let arr=["Paris","New York","Tokyo","London"];
// let cityList=[];
// for(i=0;i<arr.length;i++)
// {
//     cityList.push(arr[i]);
// }
// console.log(cityList);




// let arr=["green tea","black tea","chai","oolong tea"];
// let selectedTeas=[];
// for(let i=0;i<arr.length;i++)
// {
//     if(arr[i]=="chai")
//     {
//         break;
// }
// selectedTeas.push(arr[i]);
// }
// console.log(selectedTeas);


// let arr=["London","New York","Paris","Berlin"];
// let visitedCities=[];
// for(let i=0;i<arr.length;i++)
// {
//     if(arr[i]!="Paris")
//         visitedCities.push(arr[i]);
// }
// console.log(visitedCities);



//Forof-------
// let numbers=[1,2,3,4,5];
// let smallNumbers=[];
// for(const num of numbers){
//     if(num==4)
//         break;
//     smallNumbers.push(num);
// }
// console.log(smallNumbers);



//For of
// let arr=["chai","green-tea","herbal tea","black tea"];
// let preferedTeas=[];
// for(const teas of arr)
// {
//     if(teas=="herbal tea")
//         continue;
//     preferedTeas.push(teas);
// }
// console.log(preferedTeas);



//For in
// let citiesPopulation={
//     "London":8900000,
//     "New York":8400000,
//     "Paris":220000,
//     "Berlin":3500000,
// };
// let cityPopulations={};
// for(const city in citiesPopulation){
//     if(city=="Berlin"){
//         break;
//     }
//     cityPopulations[city]=citiesPopulation[city];
// }
// console.log(cityPopulations);



//For Each-------
// let teaCollection=["earl grey","green tea","chai","oolong tea"];
// let availableTeas=[];
// teaCollection.forEach(function (tea){
//     if(tea==="chai"){
//         return;
//     }
//     availableTeas.push(tea);
// });
// console.log(availableTeas);



// //ForEach--------
// let arr=["Berlin","Tokyo","Sydney","Paris"];
// let traveledCities=[];
// arr.forEach(function (city){
//     if(city=="Sydney")
//         return;
//     traveledCities.push(city);
// });
// console.log(traveledCities);



let arr=[2,5,7,9];
let doubledNumbers=[];
for(let i=0;i<arr.length;i++)
{
    if(arr[i]===7)
    {
        continue;
    }
    doubledNumbers.push(arr[i]*2);
}
console.log(doubledNumbers);