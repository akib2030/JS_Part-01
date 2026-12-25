// for loops
//Run the code ---> node 05_iterations/01_loops.js

for (let index = 0; index <10; index++) {
    const element = index;
    if (element == 5) {
       console.log("5 print");
        
    }
    console.log(element);
    
}

for (let i = 1; i <= 10; i++) {
    //console.log(`Ouetr loop value: ${i}`);
    for (let j = 1; j <= 10; j++) {
        //console.log(`Inner loop value: ${j} and inner loop ${i}`);
        console.log(i + '*' + j + ' = ' + i*j );
        
    }
    
}

let myArray = ["I", "Me", "My"];
for (let index = 0; index < myArray.length; index++) {
    const element = myArray[index];
    console.log(element);
    
}


//break and continue
for (let i = 1; i <= 10; i++) {
    if (i == 5) {
        console.log("Find the goal (5)");
        //break;
        continue   //ignore 5
    }
    console.log(`Value of i is ${i}`);  
    
}
