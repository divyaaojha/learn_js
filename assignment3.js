let str = "I love learning javascript";
let count=0; let maxcount=0;let countans=""; let ans ="";
for(let i = 0; i <=str.length; i++){
    if(str[i]==" " || i === str.length){
        if(maxcount<count){
            maxcount=count;
            ans =countans;
        }
        count=0;
        countans="";
    }
    else{
        countans+=str[i];
        count=count+1;
    }

}
console.log(ans);


//array rotation right by 1
let arr =[1,2,3,4,5];
let ele = arr[arr.length-1];
for(let i = arr.length-1; i >0; i--){
    arr[i]=arr[i-1];
}
arr[0]=ele;
console.log(arr);

//capitalize first letter
let inp = "hello world";
let result ="";
for(let i = 0; i<inp.length; i++){
    if(i==0 || inp[i-1]==" "){
        let char = inp[i].toUpperCase();
        result+=char;
    }
    else{
        result +=inp[i];
    }
}
console.log(result);

//assessment
let obj = {};

obj["a"] = 10;
obj["b"] = 20;
obj["a"]++;

console.log(obj);