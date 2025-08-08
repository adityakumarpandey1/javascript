// teaTypes=["herbal tea","white tea","masala chai"];
// teaTypes[1]="jasmine tea";
// teaTypes.push("Pandeyjiiiii");
// console.log(teaTypes);

//hardcopies:------
let topCities=["Berlin","SIngapore","New York"];
// let hardCopyCities=topCities.slice();
let hardCopyCities=[...topCities];
topCities.pop();
console.log(hardCopyCities);
console.log(topCities);