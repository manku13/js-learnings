// async function readFile(file){
//     return new Promise((resolve, reject) => {

//         setTimeout(() => {

//             if(file === "file3"){
//                 reject("Invalid File : " + file);
//             }
//             else{
//                 resolve("File read completed : " + file);
//             }
            
//         }, Math.random() * 3000);
//     })
// }


// async function processFile(files){
//     const results = [];
//     const errors = [];

//     let completed = 0;

//     files.forEach(file => {
//         readFile(file)
//             .then((data) => {
//                 results.push(data);
//             })
//             .catch((err) => {
//                 errors.push(err);
//             })
//             .finally(() => {
//                 completed++;
//                 if(completed === files.length){
//                     console.log("All files processed");
//                     console.log("result ", results);
//                     console.log("Error ", errors)
//                 }
//             })
//     });
// }


// --------> using Node.js "fs" module 

const fs = require("fs");

async function processFile(files) {
    const result = [];
    const errors = [];
    let completed = 0;

    files.forEach(file => {
        fs.readFile(file, (err, data) => {
            if(err){
                errors.push({
                    file: file,
                    error: err.message
                })
            }else{
                result.push({
                    file : file,
                    data : data
                })
            }
            completed++;
            if(completed === files.length){
                console.log("All files processed");
                console.log("Result : ", result);
                console.log("Error : ", errors);
            }
        })
    });
};

const files = [
    "callbacks_2.js",
    "callbacks.js",
    "test.js",
    "timer.js",
    "fetch_jsonUSer.js"
];

processFile(files);