// chapter 14-16
// Q1
// let student = [];
// Q2
// let student = newArray();
// Q3
// let arr = ["mutahir","roman","mubashir","sarim"];
// Q4
// let arr_1 = [313,109,25,18.34];
// Q5
// let result = [true,false,true,false,true];
// Q6
// let person = ["Roman","age :"+17,6.3+"ft","Mog","handsome",true];

// Q7
// let education = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M.Phil", "PhD"];
// document.write(education);
// Q8
// let student = ["Roman","Sameer","Arham"];
// let number = [320,320,480];
// let percentage = ["64%","64%","96%"];

// document.write("Score is"+student[0] +"is"+number[0]+". percentage is:"+percentage[0]+"<br>");

// document.write("Score is"+student[1] +"is"+number[1]+". percentage is:"+percentage[1]+"<br>");

// document.write("Score is"+student[2] +"is"+number[2]+". percentage is:"+percentage[2]+"<br>");

// Q9
// let array = ["red", "blue", "green", "yellow"];
// document.write(array);

// let start_color = prompt("Tell me your favorite color to add at the beginning");
// array.unshift(start_color);
// document.write("<br>" + array);

// let end_color = prompt("Tell me your favorite color to add at the end");
// array.push(end_color);
// document.write("<br>" + array);

// let double_add_start = prompt("Tell me the first color you want to add at the beginning");
// let double_add_sec = prompt("Tell me the second color you want to add at the beginning");

// array.unshift(double_add_start, double_add_sec);
// document.write("<br>" + array);

// let delete_first = prompt("Do you want to delete the first value?");
// if (delete_first == "yes") {
//     array.shift(delete_first);
//     document.write("<br>" + array);
// }

// let delete_end = prompt("Do you want to delete the last value?");
// if (delete_end == "yes") {
//     array.pop(delete_end);
//     document.write("<br>" + array);
// }

// let index = prompt("Enter the index where you want to insert your favorite color");
// let color = prompt("Tell me your favorite color");

// array.splice(Number(index), 0, color);
// document.write("<br>" + array);

// let d_index = +prompt("Enter the index from where you want to delete colors");
// let delete_d = +prompt("How many colors do you want to delete?");

// array.splice(Number(d_index), Number(delete_d));
// document.write("<br>" + array);

// Q10
// let score =[23,56,67,34,31];
// document.write("score of student"+score+"<br>");
// let get = +prompt("enter your score");
// score.push(get);
// score.sort(function(a,b){
//     return a-b;
// })
// document.write("score of odder :"+score);

// Q11
// let cities = ["karachi","islamabad","attock","Quatta","abbotabad","taxila","Swabi"];
// let seleted_cities = cities.slice(4);

// document.write("cities list :"+"<br>"+cities+"<br>");
// document.write("selected cities list :"+"<br>"+seleted_cities);

// Q12
// let cat = ["this","is","my","cat"];
// let modify_cat = cat.join("");

// document.write("Array :"+cat+"<br>");
// document.write("string :"+modify_cat);

// Q13
// let devices = [];
// devices.push("keyboard");
// devices.push("mouse");
// devices.push("printer");
// devices.push("monitor");
// document.write("Devices:<br>" + devices.join(",") + "<br><br>");
// while (devices.length > 0) {
//     let outDevice = devices.shift();
//     document.write("Out:<br>" + outDevice + "<br>");
// }
// Q14
// let manufacturers = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];

// document.write("<select>");
// for (let i = 0; i < manufacturers.length; i++) {
//     document.write("<option value='" + manufacturers[i] + "'>" + manufacturers[i] + "</option>");
// }
// document.write("</select>");
// // chapter 17-20
// Q1
// for(i=1;i<=10;i++){
//     document.write(i+"<br>")
// }
// Q2
// let num = +prompt("please tell me what is your fav table i will print it");

// let length = +prompt("please tell table length");

// for (let i = 1; i <= length; i++) {
//     document.write(num+"*"+i+"="+num*i+"<br>");
// }
// Q3
// let fruit = ["apple", "mango", "banana", "orange", "grapes", "chille"];

// for (let i = 0; i < fruit.length; i++) {
//     document.write("Element at index " + i + " is " + fruit[i] + "<br>");
// }

// Q4

// document.write("<strong>Counting:</strong><br>");
// for (let i = 1; i <= 15; i++) {
//     document.write(i + (i < 15 ? ", " : ","));
// }
// document.write("<br><br>");

// document.write("<strong>Reverse counting:</strong><br>");
// for (let i = 10; i >= 1; i--) {
//     document.write(i + (i > 1 ? ", " : ","));
// }
// document.write("<br><br>");

// document.write("<strong>Even:</strong><br>");
// for (let i = 0; i <= 20; i += 2) {
//     document.write(i + (i < 20 ? ", " : ","));
// }
// document.write("<br><br>");

// document.write("<strong>Odd:</strong><br>");
// for (let i = 1; i <= 19; i += 2) {
//     document.write(i + (i < 19 ? ", " : ","));
// }
// document.write("<br><br>");

// document.write("<strong>Series:</strong><br>");
// for (let i = 2; i <= 20; i += 2) {
//     document.write(i + "k" + (i < 20 ? ", " : ","));
// }

// Q5

// let A = ["cake", "apple pie", "cookie", "chips", "patties"];

// let userInput = prompt("Welcome to ABC Bakery. What do you want to order sir/ma'am?");

// if (userInput !== null) {
//     let searchItem = userInput.trim().toLowerCase();
//     let index = A.indexOf(searchItem);

//     if (index !== -1) {
//         document.write(`${searchItem} is <strong>available</strong> at index ${index} in our bakery`);
//     } else {
//         document.write(`We are sorry. ${searchItem} is <strong>not available</strong> in our bakery`);
//     }
// }

// Q6
// let A = [24, 53, 78, 91, 12];
// let largest = A[0];

// for (let i = 1; i < A.length; i++) {
//     if (A[i] > largest) {
//         largest = A[i];
//     }
// }

// document.write("Array items: " + A.join(",") + "<br>");
// document.write("The largest number is " + largest);

// Q7
// let A = [24, 53, 78, 91, 12];
// let smallest = A[0];

// for (let i = 1; i < A.length; i++) {
//     if (A[i] < smallest) {
//         smallest = A[i];
//     }
// }

// document.write("Array items: " + A.join(",") + "<br>");
// document.write("The smallest number is " + smallest);

// for (let i = 5; i <= 100; i += 5) {
//     document.write(i + ", ");
// }