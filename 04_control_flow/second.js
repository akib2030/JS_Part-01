// switch (key) {
//     case value:
        
//         break;

//     default:
//         break;
// }

const month= "ja";
switch (month) {
    case "ja":
        console.log("Jan");
        break;
    case "Fe":
        console.log("Feb");
        break;
    case "Mar":
        console.log("march");
        break;
    default:
        console.log("default case");  
        break;
}



//++++++++++++ Truthy +++++++++++++++++++
const userEmail = "akib@gmail.com";

if (userEmail) {
    console.log("Got user email");
    
}else {
    console.log("Dont have email");
    
}

//falsy values
//false, 0, -0, BigInt 0n, "", null, undefined, NaN

//truthy values
//"0", 'false', " ", [], {}, function(){}

if (userEmail.length === 0) {
    console.log("Array is empty");
}

const emptyObj = {}
if (Object.keys(emptyObj).length === 0 ){
    console.log("Object is empty");
    
}



//Nullish Coalescing Operator (??): Null undefined
let val1;
//val1 = 5?? 10        //5
//val1 = null ?? 10          //10
//val1 = undefined ?? 15       //15
val1 = undefined ?? 15  ?? 10     //15
console.log(val1);



//++++++++++++ terniary operator +++++++++++
// condition ? true : false

const pay = 100;
pay >= 80 ? console.log("more than 80") : console.log("less than 80");

