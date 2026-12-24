const userLogIn = true;
const userPay = true;
const logInFromGoogle = false;
const logInFromEmail = true;

if(userLogIn && userPay && 2===2){
    console.log("Allow to buy course");
}

if(logInFromEmail || logInFromGoogle){
    console.log("User log in");
}


