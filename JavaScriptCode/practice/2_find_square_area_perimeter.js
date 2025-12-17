
// WAP to find the square of given number 


let number = 10;


function getNumberSquare(num) {


    return num * num;
}


let sqr = getNumberSquare(number);

console.log("The square of given number is : " + sqr);


// cube

function getCube(n1) {

    return n1 **= 3;
}

let cube = getCube(number);
console.log("Thw cube of given number is : " + cube);



console.log("------------------------Area--------------------------------");

// area of square
function areaOfSquare(s) {
    return s **= 2;  // side square
}

let areaSquare = areaOfSquare(6);
console.log("The area of square is : " + areaSquare);


// area of rectangle
function areaOfRectangle(l, w) {
    return l * w;  // length * width
}

let areaRectangle = areaOfRectangle(5, 7);
console.log("The area of rectangle is : " + areaRectangle);


// area of triangle
function areaOfTriangle(b, h) {
    return 0.5 * b * h;  // 1/2 * base * height
}

let areaTriangle = areaOfTriangle(4, 8);
console.log("The area of triangle is : " + areaTriangle);


// area of circle
function areaOfCircle(r) {
    return 3.14 * (r**=2);  // pi r square, where r is the radius of a circle
}

let areaCircle = areaOfCircle(2);
console.log("The area of circle is : " + areaCircle);



console.log("------------------------Perimeter--------------------------------");

// perimeter of square
function PerimeterOfSquare(s) {
    return 4 * s;  // 4 x side
}

let perimeterSquare = PerimeterOfSquare(6);
console.log("The perimeter of square is : " + perimeterSquare);


// perimeter of rectangle
function PerimeterOfRectangle(l, w) {
    return 2 * (l + w);  // 2 x length + width
}

let perimeterRectangle = PerimeterOfRectangle(5, 8);
console.log("The perimeter of rectangle is : " + perimeterRectangle);


// perimeter of triangle
function PerimeterOfTriangle(a,b,c) {
    return a + b + c;  // addition of 3 sides of the triangle
}

let perimeterTriangle = PerimeterOfTriangle(4, 8, 3);
console.log("The perimeter of triangle is : " + perimeterTriangle);


// perimeter of circle
function PerimeterOfCircle(r) {
    return 2 * 3.14 * r;  // 2 pi r, where r is the radius of a circle
}

let perimeterCircle = PerimeterOfCircle(3);
console.log("The perimeter of circle is : " + perimeterCircle);
