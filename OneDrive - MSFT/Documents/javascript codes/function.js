// functions


// without input without return type
function add(){
    let a =30;
    let b=40;
    console.log("addition:", a+b);
}
add();

// with input without return type
function sub(x,y){
    let a =30;
    let b=40;
    console.log("substracttion", a-b);
}
sub(300,400);

// without input with return type
function mul(x){
    let a =30;
    let b=40;
    return a*b; 
}
let result = mul();
console.log("substracttion", result);

// with input with return type
function div(x,y){
    return  x/y;
}
console.log("division is",div(789, 10));