/*
"this" is NOT where function is created
Closures remember where function was created.

But "this" depends on:
HOW the function is CALLED.*****

"this" is determined during function CALL.
Not during function definition.
 */


/****************************************************/
// const user = {
//     name: "Divya",
//     greet: function () {
//         console.log(this.name);
//     }
// };
// user.greet();

/*
user called the function
So inside function:
this = user, so this.name becomes user.name, as user called the function

this => means the object that called it
 */

/***********************************************************/
// const user = {
//     name: "Divya",
//     greet: function () {
//         console.log(this);
//         // this means the object that called it, so whole object will be printed by printing this
//     }
// };
// user.greet();

//*****************************************************************/
const user = {
    name: "Divya",
    greet: function () {
        console.log(this.name);
    }
};
const fn = user.greet; // its greet , not greet(), so functions isnt being called, just returning the function, so fn is basically a function, and fn is calling , so its just a function call, so "this" is not user
fn();
//this === undefined => inside plain function calls.

// Who called the function?
//     Not user.
//Just a plain function call.
// So now this changes.

/***************************************************************/
const user1 = {
    name: "A",
    greet() {
        console.log(this.name);
    }
};
const user2 = {
    name: "B"
};
user2.greet = user1.greet;
user2.greet();

//Functions are reusable.
// this is dynamic.

/***********************************************/
const person = {
    name: "Divya",
    sayHi() {
        console.log(this.name);
    }
};

person.sayHi(); //this=person

const x = person.sayHi; // plain function call, so this=window, means undefined

x();
/*
const x = person.sayHi;
DOES NOT copy the function.
It copies the reference.

Same function.
Different caller.

Therefor different this.
 */


/*******************************************************/
const obj = {
    value: 100,

    show() {
        console.log(this.value);
    }
};

const another = {
    value: 500
};

another.display = obj.show;

another.display();
