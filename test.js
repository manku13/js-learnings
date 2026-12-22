// part 3 
// 1.)
function calculate(a, b, callback){
    const result = a + b;
    callback(result);
}

// 2.)
function myMap(array, callback){
    array.forEach(element => {
        callback(element)
    });
}


// 3.) 
Fix it in two different ways:
- Using let.
- Using an IIFE or closure with var.
(i didn't get tell me all the ways)


// 4.) 
Before
After
Creating
First: 5
Second: 15