let arr= [2,4,6,8];
for(let i =0; i<arr.length; i++){
   arr[i]*=2;
}
console.log(arr);
//*****************************************************************************************
//remove vowels- string is immutatble in js
let str = "hello";
let strarr= []; let index=0;
for(let i =0; i<str.length; i++){
    if(str.charAt(i) == "a" || str.charAt(i) == "e" || str.charAt(i) == "i" || str.charAt(i) == "u" || str.charAt(i) == "o"){
    }
    else{
        strarr[index++]= str.charAt(i);
    }
}
console.log(strarr.toString());// prints comma separated string
console.log(strarr.join("")); // this also works
//method2 - works
let result ="";
for(let i =0; i<str.length; i++){
    let char
    if(str.charAt(i) == "a" || str.charAt(i) == "e" || str.charAt(i) == "i" || str.charAt(i) == "u" || str.charAt(i) == "o"){
    }
    else{
       result+= str.charAt(i);
    }
}
console.log(result);

//**********************************************************
//missing number
let arr1 = [1,2,3,5];
let n = arr1.length+1;
let sumtotal = n* (n+1)/2;
let sumarr =0;
for(let i =0; i<arr1.length; i++){
    sumarr+=arr1[i];
}
console.log(sumtotal-sumarr);

let xortotal=0;

for(let i =0; i<arr1.length; i++){
    xortotal^=arr1[i];
}
for(let i=1; i<=arr1.length+1; i++){ xortotal ^=i;}

console.log(xortotal);

//**************************************************************
let arr2 = [10, 5, 20, 8];
let min = arr2[0];
let max = arr2[0];
for(let i = 1; i < arr2.length; i++) {
    if (arr2[i] > max) {
        max = arr2[i];
    }
    if (arr2[i] < min) {
        min = arr2[i];
    }

}
console.log(min);
console.log(max);

//exercise***********************************************************
let a = "5" + 2;
let b = "5" - 2;
console.log(a, b);