const name = "Akib";
const count = 455;

console.log(`Hey i'm ${name} and ID is ${count}`);     //string interpolation





const stdName = new String('Hosen-chy');

console.log(stdName[2]);
console.log(stdName.__proto__);

console.log(stdName.length);
console.log(stdName.toUpperCase());
console.log(stdName.charAt(2));
console.log(stdName.lastIndexOf('s'));

const newStd = stdName.substring(2,10);   //start> end --> swap
console.log(newStd);        //sen-chy
const newTech = stdName.slice(-10,2);   //start> end --> empty
console.log(newTech);      //Ho



const student = "   Abtahi      ";

console.log(student);
console.log(student.trim());



const sir = "sir31der@gmail.com"

console.log(sir.replace('der', 'me'));
console.log(sir.includes('sir'));   //true
console.log(sir.split('r'));

