//Dates

let myDate = new Date();

console.log(myDate);
console.log(typeof myDate);   //Object
console.log(myDate.toString());
console.log(myDate.toDateString());
console.log(myDate.toLocaleString());





let aDate = new Date(2026, 1, 1);
//let aDate = new Date(2026-01-14)          
console.log(aDate.toString());            //Feb 01 2026
console.log(aDate.toLocaleString());      // 2/1/2026, __,__,____

// let aDate = new Date(2026-01-14) 
// console.log(aDate.toLocaleString());   //01/14/2026


let myTime = aDate.now();

console.log(myTime);
console.log(myTime.getTime());
console.log(Math.floor(myTime.now()/1000));



let newDate = new Date.new();

console.log(newDate);
console.log(newDate.getMonth());
newDate.toLocaleString('default', {
    weekday: "long"
})
