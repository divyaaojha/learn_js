console.log(a);
var a = 10;
console.log(a);
//*******************************************************

sayHello(); //returns undefined
function sayHello() {
    console.log("hello");
}

//*************************************************************

{
    var a = 10;
}
console.log(a);

//************************SCOPE****************************************
// {
//     let b = 20; // let/const are only block scoped so cant be accessed outside
// }
// console.log(b);

//////// VAR is function scoped**************************************
// function test() {
//     var x = 100;
// }
// console.log(x);
//***********************************************************************
for(var i=0; i<3; i++) {}

console.log(i);
//************************************************************************
for(let i = 0; i < 3; i++) {
    setTimeout(function() {
        console.log(i);
    }, 1000);
}

/******************************************************/
for(var i = 0; i < 3; i++) {
    setTimeout(function() {
        console.log(i);
    }, 1000);
}