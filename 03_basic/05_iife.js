//Immediately Invoked Function Expressions (IIFE)

// (Function abc(){
//     console.log(`HI! Hello`);
// })();

( (name) => {
    console.log(`HI! BD ${name}`);
})("Chy")


//JS execution context
//{}---> global execution context
//function execution context
//eval execution context

//{}--> memory creation phase
//execution phase


//let val1=10;
//let val2=5;
// function addNum(num1,num2){
//     let total= num1+num2;
//     return total;
// }
// let result1 = addNum(val1,val2);
// let result2 = addNum(3,4);

//execution JS
//1. Global execution -- this
//2. memory phase
   //   val1 --> undefined
   //   val2 --> undefined
   //   addNum--> defination
   //   result1 --> undefined
   //   result2 --> undefined 
//3. Execution phase
   //   val1 <-- 10
   //   val2 <-- 5
   //   addNum--> Box(new variable envionment + exicution thread) [the box execution for every call]
      // A. memory phase
      //   val1 --> undefined
      //   val2 --> undefined
      //   total --> undefined

      // B. execution contant
      //   num1 --> 10
      //   num2 --> 5
      //   total --> 15   //exwcution  in 1. global execution
      
