// function makeTea(typeOfTea){
//     return `Making ${typeOfTea}`;
// }
// let teaOrder=makeTea("Lemon Tea");
// console.log(teaOrder);



// function orderTea(teaType){
//     function confirmOrder(){
//         return `order confirmed for chai`;
//     }
//     return confirmOrder()
// }
// let orderConfirmation=orderTea("chai");
// console.log(orderConfirmation);



//Arrow Function------------
// const calculateTotal=(price,quantity) => price*quantity;
// let totalCost=calculateTotal(499,100);
// console.log(totalCost);



function makeTea(typeOfTea){
    return `maketea: ${typeOfTea}`;
}
function processTeaOrder(teaFunction){
    return teaFunction("earl grey");
}
let order=processTeaOrder(makeTea);
console.log(order);