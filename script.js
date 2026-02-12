function greet(name) {
    return "Hello " + name;
}

console.log(greet("Olga"));

function addNumbers(num1, num2) {
    return num1 + num2;
}

console.log(addNumbers(5, 3));

let x = 10;

console.log("Global x before function:", x);

function changeValue() {
    let x = 20;  // local variable
    console.log("Inside function, local x:", x);
}

changeValue();

console.log("Global x after function:", x);

function outerFunction() {
    let count = 0;

    return function() {
        count++;               
        console.log(count);      
    }
}

const counter = outerFunction();

counter(); // 1
counter(); // 2
counter(); // 3
