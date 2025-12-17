
// Assignment 5 : Count the Number of Words in a String
// Task: Write a function to count the number of words in a given string.


function countWords(str) {
  const words = str.trim().split(/\s+/);
  return words.length;
}

str = "JavaScript helps in Automation Testing";
console.log("The Total number of words is : " + countWords(str));






// let testData = "Demo1 Demo2 Demo2";

// let wordsData = testData.split(" ");

// console.log(wordsData);


// for (let i = 0; i < wordsData.length; i++) {

//     console.log(wordsData.at(i));
// }

