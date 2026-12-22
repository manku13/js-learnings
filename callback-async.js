let counter = 0;
async function task(name, callback){
    setTimeout(() => {
        console.log(name, "completed");
        counter++;
        callback();
        if(counter == 3){
            console.log("All task completed");
        }
    }, Math.random() * 3000);
}

task("task1", ()=> {
    console.log("callback 1 executed");
});
task("task2", () =>{
    console.log("callback 2 executed");
})
task("task3", () =>{
    console.log("callback 3 executed");
})