// const a =Math.floor(-4.9);

// console.log(`expected o/p: -5`);
// console.log(`actual o/p: ${a}`)


// let i=2;

// i**=10;

// console.log(i);

// let a=(6).toFixed(2);

// console.log(typeof a); //string

// let a =8;

// console.log(typeof a);

// console.log(typeof (0.1+0.2).toFixed(0));

// let a=7;
// let b=8;

// console.log(a+b);

// let a=7.1;
// let b=2.1;

// console.log(a+b); //9.2


// let a=0.1;

// let b=0.2;

// console.log(a+b); //0.30000000000000004


// console.log(5=="5");
// console.log(5==="5");

// console.log(false||true||"hello"); //return first truthy value

// console.log(0 || 0 || false || []); //hello

//console.log("hello" && true && 1 && false && 0) // 0

// if([]){
//     console.log("truth");
// }else{
//     console.log("false");
// }

// console.log([]==true)

// console.log(true && "hello")

// console.log(false || 0)

// const count = 0;
// const display = count || 'No items';

// console.log(display);

// const user = {
//     "profile": {
//         "address": {
//             "city": "Bengaluru"
//         }
//     }
// };

// console.log(typeof user.profile);

// console.log(user.profile.address.city); //bengaluru

// const user2 = {

// };

// console.log(
//     user2.profile
//     && user2.profile.address
//     && user2.profile.address.city
// ); // handled but ugnly

//optional chaining ?.


// console.log(user2?.profile?.address?.city);
// const score = 70;
// const grade = score >= 90 ? 'A' : //chained ternary for grades
//     score >= 80 ? 'B' :
//         score >= 70 ? 'C' : 'F';

//         console.log(grade);


// let a = [1,2,3,4,5,6];

// let b = [...a,7,8,9,8];

// console.log(b);

// let max = Math.max(...[1,2,3,4,5,6,7,8,9,10]);

// console.log(max);
// let a =[1,2,3,4,5];


// let copy = a;

// copy.push(6);
// console.log(copy);
// console.log(a);

// let a = [1,2,3,4,5,6,76];


// let copy = [...a]; // shallow copy  -> new reference
// copy.push(67);
// console.log(copy);
// console.log(a);

// const base = {
//     x:1,
//     y:2
// }
// // const extended = base;
// const extended = {...base, z:3,...{a:1,b:2}}

// console.log(extended);

//deep copy structuredClone(arr);

//shallow copy

// const arr = [{
//     x:1,
//     y:2
// }];

// const shallowCopy = [...arr];

// arr[0].x=9;

// console.log(arr[0].x);
// console.log(shallowCopy[0].x);

//expectation shallow copy but -> its deep copy

// const arr = [1,2,3,4,5,6];

// const shallowCopyExpectaion = [...arr];

// arr[0]=67;

// console.log(arr[0]);
// console.log(shallowCopyExpectaion[0]);

// function myFun(...n){ //rest parameter
//     return n[0]+n[1];
// }

// const ans =myFun(1,2);

// console.log(ans);


// in operator

// const car={
//     bmw:1,
//     audi:2,
//     mercedes:3
// }

// console.log("fortuner" in car)

//instanceOf

// const arr =[];

// console.log(arr instanceof Object);


// class Animal{

// }

// class Dog extends Animal{

// }

// const dog = new Dog();

// console.log(dog instanceof Animal);


// arrays functions

// push , pop , shift , unshift,
//foreach, map,
//indexOf, includes
//,join


// const arr = [1, 2, 3, 4, 5];


// arr.push(6);
// arr.pop();
// arr.unshift(78);
// arr.shift(78);

//searching

// const index =arr.indexOf(5);
// const isThere = arr.includes(3);
// console.log(isThere)

// transforming

// const newArr =arr.forEach( //do not return any array
//     (num) =>{
//         return num*2;
//     }
//)
// const newArr =arr.map( // return updated array
//     (num) =>{
//         return num*2;
//     }
// )

// console.log(newArr[0]);


// console.log(index);

// console.log(arr);


// const newStr = ["h","e","l","l","o"];

// const str =newStr.join("-");

// console.log(str);