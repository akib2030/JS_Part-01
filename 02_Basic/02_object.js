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
//const newuUser = new Object()     //singleton
const newuUser  ={}                 //non-singleton
user.id = "455";
user.name= "Abtahi";
user.logIn = false;

console.log(user);


const regUser = {
    email : "abtahi@gpt.com",
    fullname: {
        usename: {
            firstname: "Akib",
            lastname: "Chowdhury"
        }
    }
}
console.log(regUser.fullname);
console.log(regUser.fullname.usename.lastname);  //Chowdhury


const obj1 = {1: "a", 2: "b"}
const obj2 = {1: "c", 2: "d"}
//const obj3 = {obj1, obj2}   //object into object
const obj3 = Object.assign({}, obj1, obj2)

console.log(obj3);





//***********************Object destructuring and JSON API******************
const course = {
    name: "JS",
    price: 20,
    instractor: "Abtahi"
}
console.log(course.instractor);    //Abtahi


const {instractor: inst} = course;
console.log(instractor);  //Abtahi
console.log(inst);      //Abtahi

//JSON
// {
//     "name": "Abtahi",
//     "title": "student",
//     "location": "Dhaka"
// }