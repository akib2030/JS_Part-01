// 2>1 | true,      2==1 | false,        2!=1 | true
console.log("2">1);          //true
console.log("02" > 1);       //true

console.log(null > 0);      //false
console.log(null == 0);       //false
console.log(null >= 0);      //true


console.log( undefined == 0);     //false
console.log( undefined > 0);       //false
console.log( undefined < 0);        //false

console.log("2" === 2);          // '===' ---> check dta type as well

//Data Type 
// 1. Primitive : String, Null[typeof : objecct],  Undefine, Number, Symbol, Boolean, bigNumber
// 2.Refrence(non-primitive) : Array, Object, Functions   --> typeof: object & object function









//*******************Memory************************

// stack (Primitive)   &    Heap (non-primitive)