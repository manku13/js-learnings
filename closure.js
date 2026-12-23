function counter(){
    let count = 0;
    
    return function increment(){
        count += 1;
        return count;
    }
}

const callCounter = counter();
console.log(callCounter())
console.log(callCounter())
console.log(callCounter())