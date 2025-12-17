
// Assignment 4 : Testing Dropdown Functionality
// Task: Count Vowels in a String


function countVowels(str) {
  let count = 0;
  const vowels = "aeiouAEIOU";
  for (let char of str) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count;
}

console.log("The count of vowels is : " + countVowels("Automation"));



// let stringData = "abcdeeA";

// let vowelsString = "aeiouAEIOU";

// let count = 0;


// for(let i=0 ; i<stringData.length; i++){

// //  console.log(stringData.charAt(i));

// if(vowelsString.includes(stringData.charAt(i))){

//  count ++;

// }

// }


// console.log("The count of vowels is : " + count);
