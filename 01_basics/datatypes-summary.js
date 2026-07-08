//primitive and non-primitive

//primitive //call by value,changes are made to their copy

//7 types : String,Number,Boolean,null ,undefined,Symbol(unique),BigInt

const score = 100
const scoreValue = 100.3
const isLoggedIn = false 
const outsideTemp = null
let userEmail;

const id =Symbol('123')
const anotherId =Symbol('123') //they are unique

// console.log(id === anotherId);

// const bigNumber =345678868383n //bigint
// console.log(typeof bigNumber);


//reference type //non premitive // in memory directly reference is allocated

//Array, Objects,Functions

const heros = ["shaktiman", "naagraj", "doga"]  //array
let myObj ={
    name : "farzan",
    age:22,   //object
}

const myFunction = function(){
    console.log("hello world");
}

// console.log(typeof heros)  //object
// console.log(typeof myFunction);  //object function
// console.log(myObj);





//***********************************memory************************************************************* */

//Stack(primitive ), Heap(non-premitive)

let myYoutubename = "hiteshchoudharydotcom"

let anothername = myYoutubename;  //stack memory -> a copy is given
anothername= "chaiaurcode"

// console.log(myYoutubename);
// console.log(anothername);

let userOne = {                    //heap memory -> refernce is given
    email : "123@gmail.com",
    upi : "@farzansyeds",
}

let userTwo = userOne;

userTwo.email = "farzan@gmail.com";

console.log(userOne.email);
console.log(userTwo.email);

