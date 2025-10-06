console.log("one");
console.log("two");
console.log("three");

function hello(){
    console.log("hello");
}
setTimeout(hello,5000);
setTimeout(()=>{
    console.log("hello");
},4000);
console.log("two");
console.log("three");
function sum(a,b){
    console.log(a+b);
}
function calculator(a,b,sum){
sum(a,b);

}
calculator(1,2,sum);
function getdata(id){
    setTimeout(()=>{
console.log("data",id);
    },2000);
}

getdata(1);
getdata(2);
getdata(3);

let promise = new Promise((resolve,reject)=>{
    console.log("i am a promise");
   reject("some error occured");

});
