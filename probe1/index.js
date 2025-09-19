// A constructor function in javascript is a specialized function used to create and intialize objects.
//  its acts as a blueprint for generating multiple instance of objects with similar properties and methods.


// make a function that will return object

// function userData(){
//     let obj = {};

//     obj.name = "pallavi"
//     obj.age = 23
//     obj.surname = "gayki"

//     return obj 
// }

// let x = userData()

// console.log(x)

// constructor function

function UserData(a,b){
    // this = {}
    this.name = a;
    this.age = b;

    // return this 
}
let a = new UserData("pallavi",22)
let b = new UserData("pallavi2",23)
let c = new UserData("pallavi3",24)
let d = new UserData("pallavi4",25)
let e = new UserData("pallavi5",26)

console.log(a,b,c,d,e);

let x = new Array()

console.log(x)


// object create 3 methods 

//  let objData = {}   object literal

// constructor function 

// Object.create