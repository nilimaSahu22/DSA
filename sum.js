
function sum(...args) {
    // Your implementation 
    return args.reduce((a, b) => a + b, 0);
      
}

//For the purpose of user debugging.
console.log(sum(100, 200, 300, 400));

// module.exports = sum