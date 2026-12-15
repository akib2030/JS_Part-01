//singleton
//object.create

//object literals
const sym = Symbol("sym")
const student = {
    name: "Akib",
    age: 20,
    location: "Dhaka",
    email: "akib@gmail.com",
    sym: "sym123"
}

console.log(student.age);
console.log(student.sym);             //sym123
console.log(typeof student.sym);      //string

student.age = 21
console.log(student.age);



student.greeting = function(){
    console.log("hi sii");
    
}
console.log(student.greeting());     //undefine

student.greeting1 = function(){
    console.log(`Hi, ${this.name} sii`); 
    
}
console.log(student.greeting1());










//*********************Object-2*****************
