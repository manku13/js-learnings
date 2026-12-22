console.log("Start");
fetch("https://jsonplaceholder.typicode.com/users/10").then((response) => {
    console.log("fetching request...")
    return response.json();
}).then((data) => {
    console.log(data);
})

console.log("End")