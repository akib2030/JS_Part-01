// Number & Math
const score = 99;
console.log(score);



const balance = new Number(100);

console.log(balance);
console.log(balance.toString());
console.log(balance.toString().length);
console.log(balance.toFixed(2));



const num = 12233.4566

console.log(num.toPrecision(6));  
console.log(num.toLocaleString());



//*************** Math **************

console.log(Math);
console.log(Math.random());
console.log((Math.random()*10 )+ 1);
console.log(Math.floor(Math.random()*10 )+ 1);

console.log(Math.abs(-5));
console.log(Math.round(12.64));
console.log(Math.floor(12.64));
console.log(Math.ceil(12.64));
console.log(Math.min(12,2,-1 ,64));



const min = 12;
 const max = 20;

console.log(Math.floor(Math.random() * (max - min + 1)) + min);
