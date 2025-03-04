//  function declaration 

function add(x,y){
          return x+y;
}
console.log("addition",add(5,10));


// expression  
let mul = function(x,y){
          return x*y;
}
console.log("multiplication",mul(5,10));


// arrow function

let div = (x,y)=>{
          return x/y;
}
console.log("division",div(10,5));



const mes = ()=> "Hello world";
let res = mes();
console.log(res);