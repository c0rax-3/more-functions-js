// This is called a funtion declaration. You declare a function with a name of... double.
function double(x) {
    return 2*x;
}

console.log(double(32));

// This is an arrow function. This one had a block which allows multiple statements and you must use return keyword if you want to return a value.
const triple = (x) => { 
    return 3 * x ;
}
console.log(triple(4));

// This is an arrow function with an implicit return. It does not use the return keyword but you can only have one statement.
const quadruple = (x) => 4 * x;
console.log(quadruple(54))

// This is an anonymous function definition.
const quintuple = function(x) {
    return 5 * x;
} 

console.log(quintuple(74))

const array = [1, 2, 3, 4, 5];
console.log(array)

const quadrupleArray = array.map(quadruple)
const quadrupleArray2 = array.map((x) => 4 * x)
console.log(quadrupleArray2)
console.log(quadrupleArray)

console.log(array)