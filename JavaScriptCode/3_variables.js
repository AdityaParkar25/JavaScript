// Variables in JavaScript


// Local variable
// Global variable

var password = "Test@123";  // global variable

console.log("This is outside of the function : "+ password);

function myFunction() {

    // var - keyword
    // let - keyword
    // const - keyword

    var username = "Aditya";  // local variable
    
    console.log("This is inside the function : "+ username);
    
    console.log("This is inside the function : "+ password);


}

myFunction();

console.log(username);  // ReferenceError: username is not defined
// This error occurs since username is a local variable which is defined inside the function.


