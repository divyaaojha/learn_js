function outer() {

    let count = 0;

    return function() {
        count++;
        return count;
    }
}

let a = outer();
let b = outer();

console.log(a());
console.log(a());

console.log(b());
console.log(b());
//***************************************************************
//
function createCounter() {

    let count = 0;

    return {
        increment: function() {
            count++;
        },

        getCount: function() {
            return count;
        }
    };
}

let counter1 = createCounter();

counter1.increment();
counter1.increment();

console.log(counter1.getCount());

/*
counter1
is:
an object containing functions
and those functions are closures.

counter1 = {
   increment: closure,
   getCount: closure
}
 */








/*
🔍 Your Closure Question Answers

You answered:

1
2
1
2

✅ Correct.

🧠 Why?

Because:

let a = outer();
let b = outer();

creates:

TWO separate executions

Each execution gets:

its own count variable
🔥 Memory Visualization
Closure A
count = 0

stored with:

a
Closure B
count = 0

stored with:

b

Completely independent.

🔥 This is VERY important

Closures do NOT share outer variables automatically.

Each function execution creates:

new lexical environment
 */