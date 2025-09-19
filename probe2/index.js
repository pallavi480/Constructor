// make a object of cat 


// let cat = {
//     type:cat,
//     eyes:2,
//     legs:4,
//     tail:1,
//     color:"black",
//     speed:"70kmph"

// };

// // make a object of lion

// let lion = {
//      type:cat,
//     eyes:2,
//     legs:4,
//     tail:1,
//     color:"brown",
//     speed:"80kmph"
// };

// object.create method

let cat = {
    type:"cat",
    eyes:2,
    legs:4,
    tail:1,

};


let lion = Object.create(cat)

console.log(lion)


// /employe data

let data ={
    company_name :"malgo technology privated limited",
    Designation : "Developer",
    Salary:"50k"
}

let pallavi = Object.create(data)
pallavi.name = "pallavi"
pallavi.Id = "61"


let komal = Object.create(data)
komal.name = "komal"
komal.Id = "63"


let Rutuja = Object.create(data)
Rutuja.name = "Rutuja"
Rutuja.Id = "63"


console.log(pallavi,komal,Rutuja)











console.log(pallavi)