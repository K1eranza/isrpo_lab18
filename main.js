console.log("Hello JavaScript!");

let age = 20;
let name = "Denis";
let isStudent = true;

console.log("Name: ", name);
console.log("Age: ", age);
console.log("Is student: ", isStudent);


let value = 10;
console.log("value =", value, "- тип:", typeof value);
value = "Теперь это строка";
console.log("value =", value, "- тип:", typeof value);
value = true;
console.log("value =", value, "- тип:", typeof value);


let userName = "Алексей";
console.log(`Привет, ${userName}!`);

let price = 99.99;
let temperature = -15;
let infinity = 1 / 0;
let notANumber = 0 / 0;
console.log("Infinity:", infinity);
console.log("NaN:", notANumber);
console.log("Особенность JS (0.1 + 0.2):", 0.1 + 0.2);

let bigNumber = 9007199254740991n;
let huge = BigInt("123456789012345678901234567890");
console.log("BigInt:", bigNumber);

let isAlive = true;
let isWorking = false;
let isAdult = age >= 18;
console.log("isAdult (20 >= 18):", isAdult);

let x; 
let y = undefined;
let userData = null;
console.log("undefined переменная x:", x);
console.log("null значение userData:", userData);

console.log('"Hello" - 5 =', "Hello" - 5); 
console.log('Number("Hello") =', Number("Hello"));  
console.log('0 / 0 =', 0 / 0); 
console.log('NaN === NaN =', NaN === NaN); 

const PI = 3.14;
console.log("PI =", PI);

const numbersArray = [1, 2, 3];
console.log("Исходный массив:", numbersArray);
numbersArray[0] = 10; 
console.log("После изменения первого элемента:", numbersArray);


const persons = { name: "Denis", age: 18 };
console.log("Исходный объект:", persons);
persons.age = 50; 
persons.city = "Volgograd"; 
console.log("После изменений:", persons);


let a = 10;
let b = 3;
console.log(`${a} + ${b} =`, a + b);
console.log(`${a} - ${b} =`, a - b);
console.log(`${a} * ${b} =`, a * b);
console.log(`${a} / ${b} =`, a / b);

console.log('10 + "5" =', 10 + "5");
console.log('"10" - 5 =', "10" - 5);

console.log('typeof "текст":', typeof "текст");
console.log('typeof 42:', typeof 42); 
console.log('typeof true:', typeof true);
console.log('typeof undefined:', typeof undefined); 
console.log('typeof null:', typeof null); 
console.log('typeof {}:', typeof {}); 
console.log('typeof []:', typeof []); 
console.log('typeof function(){}:', typeof function() {}); 

let numberX = null;
console.log('numberX === null:', numberX === null); 


let newPrice = 100;
console.log("Значение newPrice:", newPrice, "| Тип:", typeof newPrice);
newPrice = "сто рублей";
console.log("Значение newPrice:", newPrice, "| Тип:", typeof newPrice);