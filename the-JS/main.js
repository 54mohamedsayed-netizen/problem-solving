// // (( 1 ))
// var name = prompt("what is your name?");
// var age = Number(prompt("How old are you?"));
// var birthyear = 2026-age ;
// console.log(
// `Hello ${name}! Your are ${age}years old and your were born around ${birthyear}`
// );
////-----------------------------------
// // (( 2 ))
// var egp = Number(prompt("Enter amount in Egp : "));
// var usd = egp / 47.22;
// var eur = egp / 54.35;
// var gbp = egp / 61.95;
// console.log(
//   `${egp}EGP = ${usd.toFixed(2)} USD, ${eur.toFixed(2)} EUR, ${gbp.toFixed(2)}GBP`,
// );
/////---------------------------------
// // (( 3 ))
// var num =Number(prompt("Enter a number : "));
// if(num % 2 === 0){
//     console.log(`${num} is an even number`);
// }
// else{
//     console.log(`${num} is an odd number`);
// }
/////---------------------------------
// // (( 4 ))
// var hour = 14;
// if (hour <= 11){
//     console.log("Good morning ! ");
// }
// else if (hour <= 17){
//     console.log("Good afternoon ! ");
// }
// else{
//     console.log("Good evening ! ");
// }
/////---------------------------------
// // (( 5 ))
// var num1 = Number(prompt("Enter score1 :"));
// var num2 = Number(prompt("Enter score2 :"));
// var num3 = Number(prompt("Enter score3 :"));
// var average = (num1 + num2 + num3) / 3;
// var status;
// if (average >= 50) {
//   status = "pass";
// } else {
//   status = "fail";
// }
// console.log(`Average: ${average.toFixed(2)}, Status: ${status}`);
/////---------------------------------
// // (( 6 ))
// var num1 = Number(prompt("Enter first number "));
// var num2 = Number(prompt("Enter second number "));
// var operator = prompt("Enter opretor (+ , - , * , % , /) :");
// var resalt;
// switch (operator) {
//   case "+":
//     resalt = num1 + num2;
//     break;
//   case "/":
//     resalt = num1 / num2;
//     break;
//   case "*":
//     resalt = num1 * num2;
//     break;
//   case "%":
//     resalt = num1 % num2;
//     break;
//   case "-":
//     resalt = num1 - num2;
//     break;
//   default:
//     resalt = "Invalid oprator ";
// }
// console.log(`${num1} ${operator} ${num2} = ${resalt}`);
/////---------------------------------
// // (( 7 ))
// var num = Number(prompt("Enter a number :"));
// for (var i = 1; i <= 10; i++) {
//   console.log(`${num} X ${i} = ${num * i}`);
// }
/////---------------------------------
// // (( 8 ))
// var output = "";
// for (var i = 2; i <= 10; i += 2) {
//   output += i + " ";
// }
// console.log(output);
/////---------------------------------
// // (( 9 ))
// var result = 1;
// for(var i =1; i <= 5 ; i++)
// {
//     result *= i ;
// }
// console.log(result);
/////---------------------------------
// // (( 10 ))
// var n = 1;
// while (n * n <= 50) {
//   n++;
// }
// console.log(n);
/////---------------------------------
// // (( 11 ))
// var num1 = Number(prompt("Enter first number"));
// var num2 = Number(prompt("Enter second number"));
// num1 = num1 + num2;
// num2 = num1 - num2;
// num1 = num1 - num2;
// console.log(`After swap = num1 = ${num1}, num2 = ${num2}`);
/////---------------------------------
// // (( 12 ))
// var age = Number(prompt("Enter your age : "));
// var hasTickinput = prompt("Do you has a ticket? (yes/no)");
// var hasTick = hasTickinput === "yes";
// var canEnter = age >= 18 && hasTick;
// console.log(`Access granted: ${canEnter}`);
/////---------------------------------
// // (( 13 ))
// var num1 = Number(prompt("Enter first number"));
// var num2 = Number(prompt("Enter second number"));
// var num3 = Number(prompt("Enter third number"));

// var largest;
// if (num1 >= num2) {
//   if (num1 >= num3) {
//     largest = num1;
//   } else {
//     largest = num3;
//   }
// } else {
//   if (num2 >= num3) {
//     largest = num2;
//   } else {
//     largest = num3;
//   }
// }
// console.log(`large number is : ${largest}`);
/////---------------------------------
// // (( 14 ))
// var hours = Number(prompt("Enter hours worked"));
// var rate = Number(prompt("Enter hourly rate"));

// var reg;
// var ovTime;
// if (hours > 40) {
//   reg = 40 * rate;
//   ovTime = (hours - 40) * rate * 1.5;
// } else {
//   reg = hours * rate;
//   ovTime = 0;
// }
// var total = ovTime + reg;

// console.log(`regular:${reg} + overTime:${ovTime} = total:${total}`);
/////---------------------------------
// // (( 15 ))
// var weight = Number(prompt("Enter weight (kg):"));
// var height = Number(prompt("Enter height (m):"));

// var bmi = weight / (height * height);

// var category;
// if (bmi < 18.5) {
//   category = "Underweight";
// } else if (bmi < 25) {
//   category = "Normal weight";
// } else if (bmi < 30) {
//   category = "overweight";
// } else {
//   category = "obese";
// }
// console.log(`BMI:${bmi.toFixed(2)} - ${category}`);
/////---------------------------------
// // (( 16 ))
// var amount = Number(prompt("Enter purchase amount :"));
// var tax = amount * 0.10;
// var discound = 0;
// if (amount > 100) {
//   discound = amount * 0.05;
// }
// var final = amount + tax - discound;
// console.log(
//   `Subtotal:$${amount} , Tax:$${tax} , Discound:$${discound} , Final:$${final}`,
// );
/////---------------------------------
// // (( 17 ))
// var operation = prompt("Enter opertion (1:balance , 2:withdraw , 3:deposit ):");
// var currentbalance = Number(prompt("Enter Current balance:"));
// switch (operation) {
//   case "1":
//     console.log(`Your balance is : $${currentbalance}`);
//     break;
//   case "2":
//     var amount = Number(prompt("Enter amount : "));
//     currentbalance -= amount;
//     console.log(`Withdraw:$${amount} ,  New balance is : $${currentbalance}`);
//     break;
//   case "3":
//     var amount = Number(prompt("Enter amount : "));
//     currentbalance += amount;
//     console.log(`Deposit:$${amount} ,  New balance is : $${currentbalance}`);
//     break;
//   default:
//     console.log("Invaled opertion");
// }
/////---------------------------------
// // (( 18 ))
// var output = "";
// for (var i = 1; i <= 100; i++) {
//   if (i % 3 === 0 && i % 5 === 0) {
//     output+="FizzBuzz ";
//   }
//   else if (i % 3 === 0) {
//     output+="Fizz ";
//   }
//   else if ( i % 5 === 0) {
//     output+="Buzz ";
//   }
//   else{
//     output+=i+" ";
//   }
// }
// console.log(output);
/////---------------------------------
// // (( 19 ))
// var row = Number(prompt("Enter number of rows:"));

// for (var i = 1; i <= row; i++) {
//   var line = "";
//   for (var j = 1; j <= i; j++) {
//     line += "*";
//   }
//   console.log(line);
// }
/////---------------------------------
// // (( 20 ))
// var num = prompt("Enter a number:");
// var sum = 0;
// for (var i = 0; i < num.length; i++) {
//   sum += Number(num[i]);
// }
// console.log(`sum of digits : ${sum}`);
