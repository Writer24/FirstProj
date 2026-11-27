//1.Вывести на экран текст “Silence is golden”.
// console.log("Silence is golden");

//2. Вывести на экран текущее название дня недели, название месяца и
//  свое имя. Каждое слово должно быть в отдельной строке.

/*const  today = new Date();
// в getMonth цифры начинаются с нуля
const day = today.getMonth();
const needday = today.getDay();
const options={
    month: 'long'
}

const str1= new Intl.DateTimeFormat("ru-RU", options);

console.log(str1.format(today));
// console.log(needday);

dayslist = ['вск','пн','вторник','среда','четверг','пятница','суббота']
console.log(dayslist[today.getDay()]);
console.log("Sagat");
*/

//3. Вывести на экран пять строк из нулей, причем количество нулей 
// в каждой строке равно номеру строки.

/*
let number=1;
var str1='';
while (number<=5){
    str1 = str1 + '0 ';
    console.log(str1);
    number = number+1;
}
*/
//4.Вывести на экран прямоугольник, заполненный буквами А.
//  Количество строк в прямоугольнике равно 5, количество столбцов
//  равно 8.
/*
let number1=1;
let number2=1;
var str1='';
while (number1<=5){
    while(number2<=8){
        str1 += 'A';
        number2=number2+1;
    }
    console.log(str1);
    number1+=1;
}
*/
// console.log("DONE");
// console.log(str1);


//5.Вывести на экран букву “W” из символов “*” (звездочка).
// let number1=1;
// let number2=1;
// var str1='';
// let gran=1;
// while (number1<=2){
//     let number3=1;
//     if (number1!=1){
//         while(number3<=gran)
//         {
//             str1=" ";
//         }

//         while(number2<=12){
//         str1+= "*";
        
//         let i=1;
//         while(i<=4){

//             str1+="9";
//             i+=1;
//         }
//         number2+=6;
//     }
//     }else{
//         str1+= "*";
//     }
//     while(number2<=13){
//         str1+= "*";
        
//         let i=1;
//         while(i<=4){

//             str1+="9";
//             i+=1;
//         }
//         number2+=6;
//     }
//     number1+=1;
// }
// console.log(str1);
/*
str1="";
str1+="1";
let i=1;
while(i<=4){

    str1+="*";
    i+=1;
}
str1+="2";
console.log(str1);
*/

/*
console.log("*     *     *");
console.log(" *   * *   * ");
console.log("  * *   * *  ");
console.log("   *     *   ");
*/
//6 Вывести на экран результат вычисления 1+2−4.
// let number1= 1+2-4;
// console.log(number1);

//7 Вычислите 1/2+1/4. Ответ: 0.75
// let number1=(1/2)+(1/4);
// console.log(number1);

//8 Вычислите значение выражения (a+4b)(a−3b)+a^2 при a=2 и b=3.
//  Ответ:  -94
// let a =2
// let b=3
// let func= (a+ (4*b))* (a-(3*b)) + a**2
// console.log(func);

//9 Вычислите |x|+x^5, если x=−2. Ответ: -30
// let x =-2
// let func= Math.abs(x) + x**5;
// console.log(func);

//10  Вычислите значение выражения (x+1)^2+3(x+1)
//  при а) x=1.7; б) x=3. Ответ: а) 15.39 б) 28
// let x=1.7
// let func = (x+1)**2 + 3*(x+1)
// console.log(func)

// let y=3
// let func2 = (y+1)**2 + 3*(y+1)
// console.log(func2)


//11
//Вычислите значение выражения (|x−5|−sinx ) /3+x2+2014
// −−−−−−−−√cos2x−3 при x=−2.34. Ответ: -1.76911 (проверено!)

// let x=-2.34
// let func = (Math.abs(x-5)-Math.sin(x))/3 + (x**2+2014)**(1/2)*Math.cos(2*x)-3
// console.log(func)

//12
//Вычислите значение выражения 
// ex−2+|sin(x)|−x4⋅cos1x при x=3.6 Ответ: -156.1276

// let x=3.6
// let func= Math.E**(x-2) + Math.abs(Math.sin(x))-(x**4 * Math.cos(1/x))
// console.log(func)

//13
// Вычислите значение выражения x2+b−−−−−√5−b2sin3(x+a)x 
// при a=0.1, b=0.2 и x=1 Ответ: 1.0088

// let a =0.1
// let b=0.2
// let x=1
// let func = (x**2+b)**(1/5) - (b**2)*(Math.sin(x+a)**3)/x 
// console.log(func)

//14
// Пользователь вводит два числа. Найдите сумму и
//  произведение данных чисел.
/*
const prompt = require('prompt-sync')();
let number1 = Number(prompt("Введите первое число: "));
let number2 = Number(prompt("Введите второе число: "));
console.log(typeof number1);
let sum = number1+number2;
let product = number1*number2;
console.log(sum);
console.log(product);
*/
// alert(number);


//15 
// Пользователь вводит число.
//  Выведите на экран квадрат этого числа, куб этого числа.
/*
const prompt = require('prompt-sync')();
console.log('enter a first number');
let number1 =Number(prompt(''));
square = number1 **2;
cube = number1 **3;
console.log(square);
console.log(cube);
*/
//16 Пользователь вводит три числа. Увеличьте первое число в два раза,
//  второе числа уменьшите на 3, третье число возведите в квадрат 
// и затем найдите сумму новых трех чисел.
/*
const prompt = require('prompt-sync')();
let number1 = Number(prompt(''));
let number2 = Number(prompt(''));
let number3= Number(prompt(''));
let func  = (number1*2)+ (number2-3)+(number3**2);
console.log(func);
*/
//17
// Пользователь вводит три числа. 
// Найдите среднее арифметическое этих чисел, 
// а также разность удвоенной суммы первого и третьего чисел и 
// утроенного второго числа.

/*
const prompt=require('prompt-sync')();
let number1  = Number(prompt(''));
let number2 = Number(prompt(''));
let number3 = Number(prompt(''));
let arip = (number1+ number2 + number3)/3;
console.log(arip);
let func = (2*(number1+number3))- 3* number2;
console.log(func);
*/

//18 

// Пользователь вводит сторону квадрата.
//  Найдите периметр и площадь квадрата.
/*
console.log("Введите сторону квадрата:");
const prompt = require('prompt-sync')();
let number1 = Number(prompt(''));
let prem = number1*4;
let square = number1**2;
console.log("Perimeter: "+prem);
console.log("Square: ",square);
*/

//19

// Пользователь вводит цены 1 кг конфет и 1 кг печенья.
//  Найдите стоимость: а) одной покупки из 300 г конфет и
//  400 г печенья; б) трех покупок, каждая из 2 кг печенья и
//  1 кг 800 г конфет.
/*
const promp =  require('prompt-sync')();
let number1= Number(promp('Введите число'));
console.log("Введите число2");
let number2= Number(promp(''));
res1= 0.3* number1 + 0.4* number2;
res2= 3*(1.8*number1 + 2*number2);
console.log(res1);
console.log(res2);
*/

//20 Пользователь вводит время в минутах и расстояние в километрах.
//  Найдите скорость в м/c.
/*
const promp= require('prompt-sync')();
let distance=Number(promp('Введите дистанцию в км: '));
let time = Number(promp('Введите время в минутах'));
let res = (distance*1000)/(time*60);
console.log("ваш результат ",res, " в м/c")
*/

//21 Даны катеты прямоугольного треугольника. 
// Найдите площадь, периметр и гипотенузу треугольника.
/*
const promp = require('prompt-sync')();
let kat1 = Number(promp('Введите первый катет: '))
let kat2 = Number(promp('Введите второй катет: '))
let gip = ((kat1**2)+(kat2**2))**(1/2)
let area = (1/2)*(kat1)*(kat2)
let perimeter = kat1 + kat2+ gip
console.log('Hypotenuse:',gip);
console.log('Area: ',area);
console.log('Perimeter: ', perimeter);
*/

//22 Дано значение температуры в градусах Цельсия.
//  Вывести температуру  в градусах Фаренгейта.
/*
const promp = require('prompt-sync')();
let celsius = Number(promp('Enter a celsius temperature: '));
let fahrenheit = (celsius*1.8) +32;
console.log('Fahrenheit: ', fahrenheit);
*/
//23 Известно, что x кг конфет стоит a рублей. 
// Определите, сколько стоит y кг этих конфет, 
// а также сколько кг конфет можно купить на k рублей.
//  Все значения вводит пользователь.
/*
const promp = require('prompt-sync')();
let xkg = Number(promp("Enter x kg: "));
let arub= Number(promp("Enter a rub"));
let ykg = Number(promp("ENter y kg: "));
let priceykg = (ykg * arub)/xkg;
console.log("Price for y kg is : ", priceykg);
let kprice = Number(promp("ENter kprice: "));
let kkg = (xkg*kprice)/arub;
console.log("Kilograms for k rublei is : ",kkg);
*/
//24 Пользователь вводит количество дней, 
// указывает процент скидки и вводит сумму.
//Рассчитать прибыль,если за каждый день сумма увеличивается на 3$ 
//  и затем применяется скидка, 
// то есть итоговая сумма еще увеличивается 
// на данное число процентов.
/*const promp = require('prompt-sync')();
let sum = Number(promp("Enter a sum(summa): "));
let days =Number(promp("Enter a days: "));
let discount = Number(promp("Enter a discount"));
let allday = (sum +(3* days));
let total = (allday *(100+discount))/100;
let prib = total-sum;
console.log("Your profit : ", prib);
*/

//25
//Пользователь вводит количество недель, месяцев, лет и
//  получает количество дней за это время. Считать, что 
// в месяце 30 дней.
/*
const promp = require("prompt-sync")();
let week = Number(promp("ENter number of weeks "));
let month = Number(promp("ENter number of months "));
let year = Number(promp("Enter number years "));
let sum = week*7 + month*30 + year*365;
console.log("SUm of days is a : ",sum);
*/

//26
// Даны две переменных с некоторыми значениями.
//  Поменять местами значения этих переменных
/*
const promp = require("prompt-sync")();
let number1 = Number(promp("ENter a first number: "));
let number2 = Number(promp("ENter a second number: "));
number1 = number1 + number2;
number2 = number1 - number2;
number1 = number1 - number2;
console.log("Значение числа Number1: ", number1);
console.log("Значение числа Number2: ", number2);
*/
//27 Даны три переменные a, b и c. Изменить значения этих
//  переменных так, чтобы в a хранилось значение a+b, 
// в b хранилась разность старых значений c−a, 
// а в c хранилось сумма старых значений a+b+c. 
// Например, a=0, b=2, c=5, тогда новые значения a=2, b=3 и c=7.

/*
let a,b,c;
a= 0;
b =2;
c=5;
c = a+b+c; //c=0+2+5=7
a=a+b;//2
b= (c-b-(a-b))-(a); //(7-2-(2-2)) -(2))
console.log("A: ",a);
console.log("B: ",b);
console.log("C: ",c);
*/


//28 Пользователь вводит сумму вклада в банк и
//  годовой процент. Найдите сумму вклада через 5 лет 
// (рассмотреть два способа начисления процентов)
/*const promp = require("prompt-sync")();
let sum = Number(promp("Enter a sum: "));
let procent = Number(promp("ENter a procent: "));
let i=0;
while (i<5)
{
    sum = (sum*(100+procent) /100);
    i=i+1;
}
console.log("The finish sum: ", sum);
*/

//29 Поменяйте местами значения двух переменных, 
// не используя дополнительных переменных.
/*const promp= require("prompt-sync")(); // вызов функции prompt-sync для ввода данных
let number1 = Number(promp("ENter first number: "));//10
let number2 = Number(promp("ENter a second number: "));//5
number1 = number1+ number2;//15
number2 = number1-number2;//10
number1 = number1-number2//5
console.log("FIrst number: ", number1);
console.log("Second number: ", number2);
*/

//30Дано число a. Не пользуясь никакими арифметическими 
// операциями кроме умножения, получите а)a4 за две операции; 
// б) a6 за три операции; в) a15 за пять операций.

