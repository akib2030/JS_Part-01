//Array

const myArr = [1, 2, 3, 4, 5, "Akib"];
console.log(myArr[5]);

const myArr2 = new Array("Hi", 3, 4);
console.log(myArr2);



//methods

myArr2.push("Abtahi");     //pop()
console.log(myArr2);

myArr2.unshift(11)    //push value in the first position
console.log(myArr2);
console.log(myArr2.includes('Akib'));   //false


const newArr = myArr2.join();

console.log(typeof myArr2);      //object
console.log(myArr2);      

console.log(typeof newArr);    //string
console.log(newArr);



//slice, splice
console.log("A ", myArr2);

const aArr = myArr2.slice(1,3);
console.log(aArr);          //Hi, 3

console.log("B ", myArr2);
const bArr = myArr2.splice(1,3);
console.log(bArr);         //Hi, 3, 4





//****************Array-P-2*******************
const student = ['Akib', 'Israk', 'Rakib'];
const teacher = ['Hosen', 'Chowdhury', 'Abtahi'];

student.push(teacher);
console.log(student); //['akib'...['Hosen',...]]

console.log(student[3]);       //['Hosen', 'Chowdhury', 'Abtahi']
console.log(student[3][1]);   //Chowdhury

const allPpl = student.concat(teacher);
console.log(allPpl);    //['Akib', 'Israk', 'Rakib', 'Hosen', 'Chowdhury', 'Abtahi']

const all_Ppl = [...student, ...teacher];
console.log(all_Ppl);       //['Akib', 'Israk', 'Rakib', 'Hosen', 'Chowdhury', 'Abtahi']

const another_arr = [1, 2, 3, [4, 5, 6], 7 ,[6, 7, [4,5]]];

const real_ano_arr = another_arr.flat(Infinity);
console.log(real_ano_arr);



console.log(Array.isArray("Akib"))
console.log(Array.from("Akib"))
console.log(Array.isArray({name : "Akib"}))   //



let value1 = 12;
let value2 = 22;
let value3 = 32;

console.log(Array.of(value1, value2, value3));
