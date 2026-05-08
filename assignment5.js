
//Definition:
// ✅ A closure is:
// a function bundled together with its surrounding lexical environment.
// Simple version:
// function remembers variables from where it was created.

// 🔥 lexical access
// Meaning:
// inner function can access variables from outer scope


function outer() {

    let count = 0;

    function inner() {
        count++;
        console.log(count);
    }

    //outer function returns inner function itself
    //not the valueof inner() directly , inner() is not being called here asap
    return inner;
}

let fn = outer(); // since,outer function returns inner function itself, so fn = inner; basically
//so fn(); is actually inner(); no

fn(); // finally here inner() is called
fn();
fn();

/***************************************************************/
function test() {

    let x = 10;

    return function() {
        console.log(x);
    }
}

let a = test();
// basically means
// a = function() {
//         console.log(x);
//     }

a();
a();

//***************************************************************************
//


// 🔥 Difference #1
// return inner;
//
// returns:
// the FUNCTION itself
// NOT the result.


// 🔥 Difference #2
// return inner();
//
// This:
// CALLS the function immediately
// returns its RESULT

/*
return inner

Like:

giving someone a recipe

(Function to execute later)

return inner()

Like:

cooking the food right now
and giving finished dish

(Result already computed)
* */