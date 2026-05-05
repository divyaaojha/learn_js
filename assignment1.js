let arr= [2,4,6,8];
for(let i =0; i<arr.length; i++){
   arr[i]*=2;
}
console.log(arr);

let str = "hello";
str[1]='l';
console.log(str.substring(0,3));

let arr1 = [1,2,3,5];
let ans =0;
for(let i = 1; i< arr1[arr.length-1]; i++) {
    ans^=i;
}
console.log(ans);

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