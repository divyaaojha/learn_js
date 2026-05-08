/*
this changes depending on caller.

Sometimes we do NOT want that.
We want:
“No matter who calls function,
use THIS object.”

That’s what:

call
apply
bind

solve.
 */

function greet() {
    console.log(this.name);
}

const user1 = {
    name: "Divya"
};
greet.call(user1);
/*
greet.call(user1)
means:
“Execute greet with this = user1”
 */
/**************************************************************/
/*
function greet() {
  console.log(this.name);
}
is NOT inside object.
Still works.
Why?

Because this is decided during CALL.
Not creation.

This proves again:
this has nothing to do with where function is written
 */

/**************************************************************/
function introduce(city) {
    console.log(this.name, city);
}
const user = {
    name: "Divya"
};
introduce.call(user, "Kolkata");


/*******************************************/
// Can work for MANY objects.
//
// show.call(user1);
// show.call(user2);
// show.call(user3);
//
// Dynamic reuse.



//debugging
const user2 = {
    name: "Divya",

    greet() {
        console.log(this.name);
    }
};

//will give error
setTimeout(user2.greet.call(user2), 1000);
/*
user.greet.call(user)  => this is not a function reference that callback wants, so error
EXECUTES immediately.
 */
/*
Then What Gets Passed to setTimeout?
What does greet return?

greet() {
   console.log(this.name);
}

No return statement.
So function returns:
undefined

setTimeout(undefined, 1000)
That is the real issue.
 */

/*
HUGE Concept
These are DIFFERENT
Passing function reference
setTimeout(user.greet, 1000)

Browser stores function for later.

Executing immediately
setTimeout(user.greet(), 1000)

Function runs NOW.

Returned value gets passed.

Massive difference.

Same Problem with call()
setTimeout(user.greet.call(user), 1000)

means:

1. execute greet immediately
2. pass returned value

NOT:

pass function for later
 */