// const {
//   capitalize,
//   reverseString,
//   calculator,
//   caesarCipher,
//   analyzeArray,
// } = require("./randomStuff.js");

import {
  capitalize,
  reverseString,
  calculator,
  caesarCipher,
  analyzeArray,
} from "./randomStuff";

describe("Random Stuff", () => {
  test("Capitalize function returns capitalized string", () => {
    const input = "abcdefg";
    expect(capitalize(input)).toEqual("ABCDEFG");
  });
  test("Reverse function returns provided string in reverse order", () => {
    const input = "abcdefg";
    expect(reverseString(input)).toEqual("gfedcba");
  });
  test("Calculator add function returns sum of two numbers", () => {
    const x = 2;
    const y = 3;
    const opp = "+";
    expect(calculator(opp, x, y)).toEqual(5);
  });
  test("Calculator subtract function returns difference of two numbers", () => {
    const x = 3;
    const y = 2;
    const opp = "-";
    expect(calculator(opp, x, y)).toEqual(1);
  });
  test("Calculator multiply function returns product of two numbers", () => {
    const x = 2;
    const y = 3;
    const opp = "*";
    expect(calculator(opp, x, y)).toEqual(6);
  });
  test("Calculator devide function returns quotient of two numbers", () => {
    const x = 6;
    const y = 2;
    const opp = "/";
    expect(calculator(opp, x, y)).toEqual(3);
  });
  test("Ceaser cipher shifts from abc to def", () => {
    const str = "abc";
    const shift = 3;
    expect(caesarCipher(str, shift)).toEqual("def");
  });
  test("Ceaser cipher shifts from a bc! to d efg!", () => {
    const str = "a bc!";
    const shift = 3;
    expect(caesarCipher(str, shift)).toEqual("d ef!");
  });
  test("Ceaser cipher shifts from a_ BcD! to d_ EfG!", () => {
    const str = "a_ BcD!";
    const shift = 3;
    expect(caesarCipher(str, shift)).toEqual("d_ EfG!");
  });
  test("Ceaser cipher wraps from xyz to abc", () => {
    const str = "xyz";
    const shift = 3;
    expect(caesarCipher(str, shift)).toEqual("abc");
  });
  test("Ceaser cipher test from Odin", () => {
    const str = "HeLLo";
    const shift = 3;
    expect(caesarCipher(str, shift)).toEqual("KhOOr");
  });
  test("Odin array analysis", () => {
    expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({
      average: 4,
      min: 1,
      max: 8,
      length: 6,
    });
  });
});
