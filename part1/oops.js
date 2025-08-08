function Car(make,model){
    this.make=make;
    this.model=model;
}

let myCar=new Car("Toyota","Camry");
    // console.log(myCar);

let myNewCar=Car("Tata","Safari");
// console.log(myNewCar);

function Tea(type){
    this.type=type;
    this.describe=function(){
        return `this is a cup of ${this.type}`;
    }
}
let lemonTea=new Tea("lemon tea");
// console.log(lemonTea.describe());


function Animal(species){
    this.species=species;
}
Animal.prototype.sound=function(){
    return `${this.species} makes a sound`;
}
let dog=new Animal("Dogggg");
console.log(dog.sound());