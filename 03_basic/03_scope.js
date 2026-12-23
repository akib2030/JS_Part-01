var c=123;     

if(true){
    let a=5;
    const b=15;
    let c=25; // c=200 then output: 200,   if let c=200 then output: 123
    //console.log("Inner",c);
}
//console.log(a);
//console.log(b);
//console.log(c);  


function one(){
    const username= "Akib";

    function two(){
        const web="Mine";
        //console.log(username);
    }
    //console.log(web);
    two();
}
//one();

if(true){
    const username ="Abtahi";
    if(username === "Abtahi"){
        const channel=" eco.com"
        //console.log(username + channel);
        
    }
    //console.log(channel);     //out scope, error
    
}
//console.log(username);        //out scope, error



//+++++++++++++++++++++++++++++++!!!!!!!!!!!!!!!
console.log(another(5));

function another(num){
    return(num + 1);             //6
}

anotherOne(5);
const anotherOne= function(num){     //hosting
    return num+2;
}
