//function declaration : Hoisted
function greet1(name){
          return `Hello,${name}`
}
console.log(greet1("dileep"))

//function expression  : not Hoisted
let greet2 = function(name){
          return `Hello,${name}`
}
console.log(greet2("Kumar"))


// arrow function   : callback 
let greet3 = (name)=>{
          return `Hello,${name}`
}
console.log(greet3("giri"))

