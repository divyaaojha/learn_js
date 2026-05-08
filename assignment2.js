// reverse words
// Input:"i love js"
// Output:"js love i"

let str = "i love js";
let strarr= str.split(" ");
let result ="";
for(let i =strarr.length - 1;i>=0;i--){
    result+= strarr[i];
    if(i>0){
        result+=" ";
    }

}
console.log(strarr);
console.log(result);

//CHECK PALINDROME ******************************************************
let input = "madam"; let flag =true;
let i=0, j=input.length-1;
while(i<=j){
    if(input[i] != input[j]){
        flag=false;
    }
    i++;
    j--;
}
console.log(flag);

//second largest without sorting***************************************************
let arr2=[10,5,20,8];
let maxi =-1;
let secmaxi = -2;
for(let i =0;i<arr2.length;i++){
    if(arr2[i]>maxi){
        secmaxi = maxi;
        maxi = arr2[i];
    }
    else if(arr2[i]<maxi && arr2[i]>secmaxi){
        secmaxi = arr2[i];
    }
}
console.log(secmaxi);


//debugging***********************************************************
// let arr = [1,2,3];
//
// for(let i = 0; i <= arr.length; i++) {
//     console.log(arr[i]);
// }



//frequency counter **********************************************************
//i/p: [1,1,2,3,2,1]
//o/p:
// {
//     1:3,
//     2:2,
//     3:1
// }

let numarr= [1,1,2,3,2,1];
let num;
let freq={

};
for(let i=0; i<numarr.length;i++){
    num=numarr[i];
  if(freq[num] ===undefined){
      freq[num] = 1;
  }
  else{
     freq[num]++;
  }
}
console.log(freq);

//{ '1': 3, '2': 2, '3': 1 }   :o/p