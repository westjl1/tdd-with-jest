// const capitalize = function (inString) {
//   let retString = "";
//   for (let i = 0; i <= inString.length; i++) {
//     retString += inString.charAt(i).toUpperCase();
//   }
//   return retString;
// };

// const reverseString = function (inString) {
//   let retString = "";
//   for (let i = inString.length; i >= 0; i--) {
//     retString += inString.charAt(i);
//   }
//   return retString;
// };

// const calculator = function (opp, num1, num2) {
//   switch (opp) {
//     case "+":
//       return num1 + num2;
//       break;
//     case "-":
//       return num1 - num2;
//       break;
//     case "*":
//       return num1 * num2;
//       break;
//     case "/":
//       return num1 / num2;
//       break;
//   }
// };

// const caesarCipher = function (inString, shift) {
//   let retString = "";
//   for (let i = 0; i < inString.length; i++) {
//     let currentCharacter = inString.charAt(i);
//     const isUpper = /[A-Z]/.test(currentCharacter);
//     if (isUpper) currentCharacter = currentCharacter.toLowerCase();
//     if (ALPHABET.includes(currentCharacter)) {
//       let alphIndex = ALPHABET.indexOf(currentCharacter);
//       let shiftPos = alphIndex + shift;
//       if (shiftPos >= 25) {
//         shiftPos = shiftPos - 25 - 1;
//       }
//       retString += isUpper
//         ? ALPHABET[shiftPos].toUpperCase()
//         : ALPHABET[shiftPos];
//     } else {
//       retString += currentCharacter;
//     }
//   }
//   return retString;
// };

// const ALPHABET = [
//   "a",
//   "b",
//   "c",
//   "d",
//   "e",
//   "f",
//   "g",
//   "h",
//   "i",
//   "j",
//   "k",
//   "l",
//   "m",
//   "n",
//   "o",
//   "p",
//   "q",
//   "r",
//   "s",
//   "t",
//   "u",
//   "v",
//   "w",
//   "x",
//   "y",
//   "z",
// ];

// const analyzeArray = function (arr) {
//   const arrayLength = arr.length;
//   let sum = 0;
//   let min = null;
//   let max = null;
//   for (let i = 0; i < arrayLength; i++) {
//     sum += arr[i];
//     if (min) {
//       if (arr[i] < min) {
//         min = arr[i];
//       }
//     } else {
//       min = arr[i];
//     }
//     if (max) {
//       if (arr[i] > max) {
//         max = arr[i];
//       }
//     } else {
//       max = arr[i];
//     }
//   }
//   return {
//     average: sum / arrayLength,
//     min: min,
//     max: max,
//     length: arrayLength,
//   };
// };

function capitalize(inString) {
  let retString = "";
  for (let i = 0; i <= inString.length; i++) {
    retString += inString.charAt(i).toUpperCase();
  }
  return retString;
}

function reverseString(inString) {
  let retString = "";
  for (let i = inString.length; i >= 0; i--) {
    retString += inString.charAt(i);
  }
  return retString;
}

function calculator(opp, num1, num2) {
  switch (opp) {
    case "+":
      return num1 + num2;
      break;
    case "-":
      return num1 - num2;
      break;
    case "*":
      return num1 * num2;
      break;
    case "/":
      return num1 / num2;
      break;
  }
}

function caesarCipher(inString, shift) {
  let retString = "";
  for (let i = 0; i < inString.length; i++) {
    let currentCharacter = inString.charAt(i);
    const isUpper = /[A-Z]/.test(currentCharacter);
    if (isUpper) currentCharacter = currentCharacter.toLowerCase();
    if (ALPHABET.includes(currentCharacter)) {
      let alphIndex = ALPHABET.indexOf(currentCharacter);
      let shiftPos = alphIndex + shift;
      if (shiftPos >= 25) {
        shiftPos = shiftPos - 25 - 1;
      }
      retString += isUpper
        ? ALPHABET[shiftPos].toUpperCase()
        : ALPHABET[shiftPos];
    } else {
      retString += currentCharacter;
    }
  }
  return retString;
}

const ALPHABET = [
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
  "l",
  "m",
  "n",
  "o",
  "p",
  "q",
  "r",
  "s",
  "t",
  "u",
  "v",
  "w",
  "x",
  "y",
  "z",
];

function analyzeArray(arr) {
  const arrayLength = arr.length;
  let sum = 0;
  let min = null;
  let max = null;
  for (let i = 0; i < arrayLength; i++) {
    sum += arr[i];
    if (min) {
      if (arr[i] < min) {
        min = arr[i];
      }
    } else {
      min = arr[i];
    }
    if (max) {
      if (arr[i] > max) {
        max = arr[i];
      }
    } else {
      max = arr[i];
    }
  }
  return {
    average: sum / arrayLength,
    min: min,
    max: max,
    length: arrayLength,
  };
}

export { capitalize, reverseString, calculator, caesarCipher, analyzeArray };

// module.exports = {
//   capitalize,
//   reverseString,
//   calculator,
//   caesarCipher,
//   analyzeArray,
// };
