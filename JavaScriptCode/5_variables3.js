
var username = "Demo1";

// value reassignment 

username = "Demo2";

// variable redeclaration 

var username = "Demo3";

console.log(username);

// ===================== let keyword ======================


let password = "Test";

// re-assignment

password = "Test123";

// re-declaration

// let password = "Test1234556"; // this gives error since re-declaration cannot be done for let keyword.

console.log(password);


// ===================== const keyword ======================

const url = "www.google.com";

// reassignment 
// url = "www.amazon.com";  // TypeError: Assignment to constant variable.

// re-declaration
// const url = "www.yahoo.com"; // Cannot redeclare block-scoped variable 'url'.ts(2451)
// reassignment and re-declaration cannot be done for const keyword.

console.log(url);


