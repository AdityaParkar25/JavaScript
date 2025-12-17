
// implicit conversion
console.log("This is implicit conversion :-");

let result;

// Convert number to string
result = "3" + 2;
console.log(result, "-", typeof (result));

result = "3" + true;
console.log(result, "-", typeof (result));



// explicit conversion
console.log("This is explicit conversion :-");

let res;

// convert string to number
res = Number("5");
console.log(res, "-", typeof (res));

// convert boolean to string
res = String(true);
console.log(res, "-", typeof (res));


