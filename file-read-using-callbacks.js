const fs = require("fs");

function fileRead(file, callback){
    fs.readFile(file, (err, data) => {
        if(err){
            callback(err, null);
        }
        else{
            callback(null,{
                file : file,
                content : data
            })
        }
    })
}

function processFile(files){
    const results = [];
    const errors = [];
    let completed = 0;
    files.forEach(file => {
        fileRead(file, (err, data) => {
            if(err){
                errors.push({
                    file : file,
                    error : err.message
                });
            }else{
                results.push(data);
            }
            completed++;
            if(completed === files.length){
                console.log("All files processed");
                    console.log("Result : ", results);
                    console.log("Error : ", errors);
            }
        })  
    })
}

const files = [
    "callbacks_2.js",
    "callbacks.js",
    "test.js",
    "timer.js",
    "fetch_jsonUSer.js"
];

processFile(files);