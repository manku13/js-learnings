async function readFile(file){
    return new Promise((resolve, reject) => {

        setTimeout(() => {

            if(file === "file3"){
                reject("Invalid File : " + file);
            }
            else{
                resolve("File read completed : " + file);
            }
            
        }, Math.random() * 3000);
    })
}


async function processFile(files){
    const results = [];
    const errors = [];

    let completed = 0;

    files.forEach(file => {
        readFile(file)
            .then((data) => {
                results.push(data);
            })
            .catch((err) => {
                errors.push(err);
            })
            .finally(() => {
                completed++;
                if(completed === files.length){
                    console.log("All files processed");
                    console.log("result ", results);
                    console.log("Error ", errors)
                }
            })
    });
}

const files = [
    "file1",
    "file2",
    "file3",
    "file4",
    "file5"
];

processFile(files);