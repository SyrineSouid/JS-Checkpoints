//String Manipulation Functions:
console.log("String Manipulation Functions");
console.log("=>");
function reverseString(string){
    return string.split("").reverse().join("");
}
function countCharacters(string){
    return string.length;
}
function wordCapitalize(string){
    let word= string.split(" ");
    for (let i = 0; i < word.length; i++) {
    let x = word[i].split("");
    x[0] = x[0].toUpperCase();
    word[i] = x.join("");
  }
  return word.join(" ");
}
let str1= "Gomycode";
console.log(`Reverse of "${str1}" : ${reverseString(str1)}`);
let str2= "AI Dev Bootcamp";
console.log(`Count of "${str2}" : ${countCharacters(str2)}`);
let str3= "syrine";
console.log(`Capitalization of "${str3}" : ${wordCapitalize(str3)}`);
let str4="java script test";
console.log(`Capitalization of "${str4}" : ${wordCapitalize(str4)}`);
console.log("---------------------");
console.log("Array Functions");
console.log("=>");

//Array Functions:
function max(array){
    let max=array[0];
    for (i of array){
        if (i>max){
            max=i;
        }
    }
    return max;
}
function min(array){
    let min=array[0];
    for (i of array){
        if (i<min){
            min=i;
        }
    }
    return min;
}
function sum(array){
    let s=0;
    for (i of array){
        s+=i;
    }
    return s;
}
function filterArray(array,condition){
    return array.filter(condition);

}
let numbers=[10,5,9,-4,7,3,250,14];
console.log(`Array: [${numbers}] -> Max: ${max(numbers)}`);
console.log(`Array: [${numbers}] -> Min: ${min(numbers)}`);
console.log(`Array: [${numbers}] -> Sum: ${sum(numbers)}`);
console.log(`Array: [${numbers}] -> Condition: (0 < num < 100): -> Filter: ${filterArray(numbers,num => num>0 && num<100)}`);
console.log("---------------------");
console.log("Mathematical Functions");
console.log("=>");

//Mathematical Functions:
function factorial(number){
    let f=1;
    for(i=number;i>0;i--){
        f*=i;
    }
    return f
}
function primeNumber(number){
  if (number <= 1) {
    return false;
  }

  for (let i = 2; i < number; i++) {
    if (number % i === 0) {
      return false; 
    }
  }

  return true;
}
function FibonacciSequence(term){
    let seq=[];
    if (term<=0){
        seq=[];
    }
    else if (term==1){
        seq=[1];
    }
    
    else {
        seq=[0,1];
        for(let i=2;i<term;i++){
            seq.push(seq[i - 2] + seq[i - 1]);
        }
    }
    return seq;
}
let number=6;
console.log(`Number: [${number}] -> Factorial: ${factorial(number)}`);
let num1= 7;
let num2= 10;
console.log(`Number: [${num1}] -> is Prime: ${primeNumber(num1)}`);
console.log(`Number: [${num2}] -> is Prime: ${primeNumber(num2)}`);
let term= 9;
console.log(`Term: [${term}] -> Fibonacci Sequence: [${FibonacciSequence(term)}]`);