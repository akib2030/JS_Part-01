const user={
    username: "Abtahi",
    age: 21,

    welcomeMessage: function() {
        console.log(`${this.username}, welcome here!`);
        //console.log(this);
        
    }
}
user.welcomeMessage();
user.username= "Akib"
user.welcomeMessage();
//console.log(this);       //only it, output: {} [browser object: window object]

function eco(){
    let username= "Hosen";
    console.log(this.username);     //undefined  [this: only work in object, not in function]
}
eco()

// const eco = function(){
//     let username= "Hosen";
//     console.log(this.username);     //undefined
// }
// eco()

const eco1 = () => {
    let username= "Hosen";
    console.log(this);     //{}   [arrow fun => ]
}
eco1()

const addTwo = (num1, num2) => {     //arrow function
    return num1+num2                //explecite return
}
console.log(addTwo(1,2));

//const addTwo = (num1, num2) => (num1+num2)      //implecit return
//console.log(addTwo(1,2));

const addTwo1 = (num1, num2) => ({username: "Chy"})
console.log(addTwo(1,2));