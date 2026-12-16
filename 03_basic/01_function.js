//******************function and parameters***********

function hey(){
    console.log("A");
    console.log("k");
    console.log("i");
    console.log("b");
}
hey()


function addNumber(num1, num2){       //(parameter)
   console.log(num1 + num2);
   
}
addNumber(3, 2)                         //(argument)
addNumber(3, "2")                             //32
addNumber(3, null)                          //3



function addNumber(num1, num2){       
   return num1 + num2;
}
/*
const result= addNumber(10 + 10)
console.log(result);                   //30
*/
console.log(addNumber(2,2));            //4

function addNumber(num1, num2){       
   result = num1 + num2;
   return result;
}
const addResult = addNumber(100, 200)
console.log(addResult);                //300



function userLogin(username){
    if(!username){
        console.log("Please enter an username");
        return;
    }
    return `${username} just logged in`
}
console.log(userLogin("Abtahi"));       //Abtahi just logged in  
console.log(userLogin());
