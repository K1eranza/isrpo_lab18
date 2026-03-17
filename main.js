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
let temperature1 = -15;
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

let num = 42;
let str1 = String(num);
let str2 = num.toString();
let str3 = "" + num;
console.log('String(42):', str1, '| тип:', typeof str1);
console.log('42.toString():', str2, '| тип:', typeof str2);
console.log('"" + 42:', str3, '| тип:', typeof str3);

let strNum = "123";
let int1 = Number(strNum);
let int2 = parseInt("42.5");
let float = parseFloat("3.14");
let int3 = +"99";
console.log('Number("123"):', int1, '| тип:', typeof int1);
console.log('parseInt("42.5"):', int2, '| тип:', typeof int2);
console.log('parseFloat("3.14"):', float, '| тип:', typeof float);
console.log('+"99":', int3, '| тип:', typeof int3);

let bool1 = Boolean(1);
let bool2 = !!1;
let bool3 = Boolean(0);
let bool4 = Boolean("");
console.log('Boolean(1):', bool1);
console.log('!!1:', bool2);
console.log('Boolean(0):', bool3);
console.log('Boolean(""):', bool4);

console.log('"5" + 3 =', "5" + 3); 
console.log('"5" - 3 =', "5" - 3); 
console.log('"5" * "2" =', "5" * "2"); 
console.log('true + 1 =', true + 1);
console.log('false + 1 =', false + 1); 
console.log('null + 1 =', null + 1); 
console.log('undefined + 1 =', undefined + 1); 

console.log('Правило 1: "5" + 3 + 2 =', "5" + 3 + 2); 
console.log('Правило 2: "5" - 3 =', "5" - 3); 

console.log('5 == "5":', 5 == "5");   
console.log('5 === "5":', 5 === "5"); 
console.log('0 == false:', 0 == false);   
console.log('0 === false:', 0 === false); 
console.log('null == undefined:', null == undefined);   
console.log('null === undefined:', null === undefined); 

let obj1 = { name: "John" };
let obj2 = { name: "John" };
let obj3 = obj1; 

console.log('obj1 == obj2:', obj1 == obj2);   
console.log('obj1 === obj2:', obj1 === obj2); 
console.log('obj1 == obj3:', obj1 == obj3);   
console.log('obj1 === obj3:', obj1 === obj3); 

let arr1 = [1, 2, 3];
let arr2 = [1, 2, 3];
console.log('arr1 == arr2:', arr1 == arr2);  
console.log('arr1 === arr2:', arr1 === arr2); 

console.log("Это обычное сообщение");
console.warn("Это предупреждение");
console.error("Это ошибка");

console.group("Пользователь");
console.log("Имя: Эля");
console.log("Возраст: 18");
console.groupEnd();

console.table([
    { name: "Роман", age: 19 },
    { name: "Эля", age: 18 }
]);

console.time("Цикл");
for (let i = 0; i < 1000000; i++) {
}
console.timeEnd("Цикл");

let x1 = 10;
let y1 = 5;
console.log(`${x1} + ${y1} =`, x1 + y1);
console.log(`${x1} - ${y1} =`, x1 - y1);
console.log(`${x1} * ${y1} =`, x1 * y1);
console.log(`${x1} / ${y1} =`, x1 / y1);


let a2 = 15;
let b2 = 7;

console.log(`a2 = ${a2}, b2 = ${b2}`);
console.log(`Сложение: ${a2} + ${b2} =`, a2 + b2);
console.log(`Умножение: ${a2} * ${b2} =`, a2 * b2);
console.log(`Вычитание: ${a2} - ${b2} =`, a2 - b2);
console.log(`Деление: ${a2} / ${b2} =`, a2 / b2);

console.log("\nзадание №1:");

let temperature = 25;

if (temperature > 25) {
    console.log("Жарко");
} else if (temperature > 15) {
    console.log("Тепло");
} else {
    console.log("Холодно");
}

console.log("\nзадание №2:");
let isLoggedIn = true;
let isAdmin = false;

if (isLoggedIn && isAdmin) {
    console.log("Полный доступ");
} else if (isLoggedIn && !isAdmin) {
    console.log("Ограниченный доступ");
} else {
    console.log("Доступ запрещён");
}

console.log("\nзадание №3:");
let a3 = 10;
let b3 = "10";

console.log(`a3 = ${a3} (${typeof a3}), b3 = ${b3} (${typeof b3})`);
console.log('a3 == b3:', a3 == b3);   
console.log('a3 === b3:', a3 === b3); 


let age2 = 20;
let message = age2 >= 18 ? "Совершеннолетний" : "Несовершеннолетний";
console.log(`Возраст ${age2}:`, message);

console.log("\nзадание №4:");

let monthNumber = 3;
let monthName;

switch (monthNumber) {
    case 1:
        monthName = "Январь";
        break;
    case 2:
        monthName = "Февраль";
        break;
    case 3:
        monthName = "Март";
        break;
    case 4:
        monthName = "Апрель";
        break;
    case 5:
        monthName = "Май";
        break;
    case 6:
        monthName = "Июнь";
        break;
    case 7:
        monthName = "Июль";
        break;
    case 8:
        monthName = "Август";
        break;
    case 9:
        monthName = "Сентябрь";
        break;
    case 10:
        monthName = "Октябрь";
        break;
    case 11:
        monthName = "Ноябрь";
        break;
    case 12:
        monthName = "Декабрь";
        break;
    default:
        monthName = "Неверный номер месяца";
}

console.log(`Месяц №${monthNumber}:`, monthName);

let day = 2;
console.log(`День ${day} (без break):`);
switch (day) {
    case 1:
        console.log("Понедельник");
    case 2:
        console.log("Вторник");
    case 3:
        console.log("Среда");
    default:
        console.log("Остальные дни");
}
