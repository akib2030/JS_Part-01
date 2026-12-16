//++++++++++++++++Function with objects+++++++++++

function calculatePrice(...num1){
    return num1;
}
//console.log(calculatePrice(100, 200, 300, 400));       //[100, 200, 300, 400]

function calculatePrice(val1, val2,...num1){
    return num1;
}
//console.log(calculatePrice(100, 200, 300, 400, 500));       //[ 300, 400, 500]


const users = {
    username: "Abtahi",
    price: 99
}
function objectHandle(anyobject){
    console.log(`Usernmae is ${anyobject.username} and price is ${anyobject.price}`);
}
objectHandle({
    username: "Akib",
    price: 199
})


const myArr = [200, 300, 400, 500]
function return2ndValue(getArr){
    return getArr[1]
}
//console.log(return2ndValue(myArr));
console.log(return2ndValue([100, 200, 300, 400]));

