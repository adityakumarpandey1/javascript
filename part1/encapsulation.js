//encapsulation
// class BankAccount{
//     #balance=0;

//     deposit(amount){
//         this.#balance+=amount;
//         return this.#balance;
//     }

//     getBalance(){
//         return `$ ${this.#balance}`;
//     }
// }
// let account=new BankAccount();
// console.log(account.getBalance());


//Abstraction

// class CoffeMachine{
//     start(){
//         return `Starting the machine.....`;
//     }

//     brewCoffee(){
//         return `Brewing coffee`;
//     }
//     pressStartButton(){
//         let msgOne=this.start();
//         let msgTwo=this.brewCoffee();
//         return `${msgOne}+${msgTwo}`;
//     }
// }
// let myMachine=new CoffeMachine();
// console.log(myMachine.pressStartButton());


//Polymorphism......

// class Bird{
//     fly(){
//         return `Flying`;
//     }
// }
// class Penguin extends Bird{
//     fly(){
//         return `Penguins cant fly`;
//     }
// }

// let bird =new Bird();
// let penguin=new Penguin();
// console.log(bird.fly());
// console.log(penguin.fly());


//Static

// class Calculator{
//     add(a,b){
//         return a+b;
//     }
// }

// let miniCalc=new Calculator();
// console.log(miniCalc.add(2,3));





// class Calculator{
//     static add(a,b){
//         return a+b;
//     }
// }
// console.log(Calculator.add(2,3));


//getters and Setters

class Employee{
    #salary;
    constructor(name,salary){
        this.name=name;
        this.#salary=salary;
    }
    get salary(){
        return `You are not allowed to see salary`;
    }
    set salary(value){
        if(value<0){
            console.error("Invalid salary");
        }
        else{
            this._salary=value;
        }
    }
}
let emp=new Employee("Alice",500000);
console.log(emp._salary);
emp.salary=-60000;