// function calculate(a, b, callback){
//     const result = a + b;
//     callback(result);
// }

// function display(answer){
//     console.log(answer);
// }

// calculate(10, 20, display)


// callback with anonymous functions
// function calculate (a, b, callback){
//     const result = a + b;
//     callback(result);
// }

// calculate(10, 20, function (answer){
//     console.log("The answer is : ", answer);
// });

// ---> Asynchronous Callback
// console.log("Start");

// setTimeout(function() {
//     console.log("Callback Executed");
// }, 1000)

// console.log("End")


// ----> forEach Loop
const numbers = [10, 20, 30, 40];
numbers.forEach(element => {
    console.log("forEach loop -> ",element)
});


// ----> map()
let result = numbers.map(value => {
    return value * 2
});
console.log(result);


let result2 = numbers.filter(value => {
    return value > 20;
});
console.log(result2)


// ----> find()
let result3 = numbers.find(value => {
    return value > 30;
});
console.log(result3);


// ----> reduce()
let result4 = numbers.reduce((sum, curValue) => {
    return sum + curValue;
}, 0);
console.log(result4)