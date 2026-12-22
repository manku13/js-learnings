// function process(callback = () => {}){
//     callback();
// }
// process();

function process(callback){
    if (typeof callback === "function"){
        callback();
    }
    else{
        console.log("Invalid callback")
    }
}

process(() => {
    const sum = 10 + 20;
    console.log("Returned sum is : ", sum);
});