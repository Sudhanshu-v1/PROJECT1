//Arithmetic operators in js => + -  * % / **
// assignment operator => = ,=+,=-, =%, =*, =/, =**
//  let num = 10
//  let num1 = 30
//  let res = num =+num1
//  console.log(res)
 // logical operator => AND, OR , NOT
//  let a = 10
//  let  b= 10
// let res = a<70||b==a && a> 5
 
//  console.log(res)

// let num =10
// let num2 = 20 
// let res =" javascript" + 2  
// // used for concatenation
// console.log(res)
                     // bitwise operators => & , |, ~, >>,<<
// js operates on 32 bits
// let num = 5
// let num1 = 8
// let res = num & num1
// console.log(res)
// let num =10
// let res = num >>1    // right shift halves the value 
// console.log(res)     // left shift doubles the value
                          // Uninary operator => typeof , ++a , a++
                          // String operator 
//  let num = -"javascript"
//  console.log(typeof num)
//  console.log(num)      

 // ternary operator => conditional chaining
//  let a= 10
//  let b = a>5?console.log("10 is greater than 5"): console.log(false) // here colomn is used as condition

// conditional statements=> if , else-if , if else -if ladder , switch
// if statement
// let num = 10;
// if ( num>5){
//     console.log("10 is greater than 5 ");
// }

//if-else statement 
// let num = 10;
// if ( num>5){
//     console.log("10 is greater than 5 ");
// }else {
//     console.log( "10 is less than 5")
// }
// perform bitwise , special operators 

// let a = 20
// let b = 2
//  let res = a **b
// console.log(res)
//strict mode in js 
// assignment operator
//  let a = 10
//  let b = 20
// let c = a<b && b==a
// console.log(c)   

// let marks = prompt(' Enter your marks:')
// if (marks>=80 && marks <=100)
// {
//     console.log(' grade A')
// }
//  else if (marks< 0 || marks > 100){
//     console.log('enter valid marks between 0 to 100')
//  }

// Logical operators exapmles :
// let a = true;
// let b = 'solitaire';
// let c = a && b ;
// console.log(c);

// let a = false;
// let b = 'solitaire';
// let c = a && b ;
// console.log(c);

// let a = 7;
// let b = 3;
// let c = a>5 && b<5;
// console.log(c)

// let x = 0;
// let y = x || 5;
// console.log(y)

// let y = 10;
// let z = 20;
// console.log(y&&z);

// let m = !true;
// console.log(m)

// let num = 4;
// let num1 = num > 2 || num === 10 ;
// console.log(num1);

// console.log("" && "hello");

// console.log(null || "Javascript");

// let p = 5;
// let q = p>3 && p<10 ;
// console.log(q)

// Ternary operator :
// let age = 20;
//  let b =  age>18 ? console.log('Adult '):console.log( 'minor');

// let num = 9;
// let b = num % 3 === 0 ? console.log(' Divisible'): console.log('Not dividible');

// let marks = 60;
// let x = marks>50 ? console.log(' Pass '): console.log('Fail');

// let a = 8;
// let b = 12;
// let c = a>b ? console.log(a): console.log(b);

// let isOnline = false;
// let res = isOnline ? console.log('Online'): console.log('Offline');

// let temp = 25;
// let res = temp >20 ? console.log('Warm'): console.log('Cold');

// let score = 80;
// let res = score>75 ? console.log('Excellent'): console.log("Good");

// let value = 0;
// let res = value? console.log('True'): console.log('False');

// let price = 70;
// let res = price>50? console.log(price - 10 ) : console.log(price);

// let name = "JS"
// let res = name ? console.log('Has value'): console.log(' Empty');



// conditional statements=> if , else-if , if else -if ladder , switch, break , continue 
// loops in js=> for , while , do while, forin , forof 

// let a =10;
// if (a>10){
//     console.log('true')
// }else{
//     console.log('false')
// }

// let marks = Number(prompt('Enter your marks:'))
// let marks = 50
// if(marks>=80 && marks <=100){
//     console.log('Grade A')
// }else if(marks<=79 && marks>=50){
//     console.log('Grade B')
// }
// else if(marks<=49 && marks>=30){
//     console.log('Grade C')
// } else if (marks< 0 || marks > 100){
//        console.log('enter valid marks between 0 to 100')
//      }
// else{
//     console.log('Fail')
// }

// let day = 4;
// switch(day){
//     case 1:
//         console.log('Monday')
//         break
//     case 2:
//         console.log('Tuesday')
//         break
//     case 3:
//         console.log('Wednesday')
//         break
//     case 4:
//         console.log('Thursday')
//         break
//     case 5:
//         console.log('froday')
//         break
//     case 6:
//         console.log('Saturday');
//         break;
//     case 7:
//         console.log('Monday');
//         break ;
//         default:
//             console.log('Sunday');
// }

// loops 
//for loop => for(variable initilize ; condition ;increment/decrement)
// for (let a = 0; a<=10; a++){
//     console.log(a);
// }

// while loop => let a = 0
// let num =0;
// while(num<= 10){
//     console.log(num)
//     num = num+2
// }

//do while => it will execute once 
// let num = 0
// do{
//     console.log(num)
//     num++
// }
// while(num<=10)

//forof=> used for iteration on iterables
// let arr = [10 , 20 , 30,  40,50]
// for(let i of arr){
//     console.log(i)
// }
// let arr = 'hello'
// for(let i of arr){
//     console.log(i)
// }
// let arr = 'hello'
// console.log(arr[1])

// let a ={
//     1:'one',
//     2:'two',
//     3:'three'
// }
// for(let i in a){
//     console.log(i +':'+ a[i])
// }


// for (let a = -15; a<=0; a++){
//         console.log(a);
//     }

// let age =15;
// if(age<18){
//     console.log('Minor')
// }
// else{
//     console.log('adult')
// }

// let num = 0
// do{
//     console.log(num)
//     num++
// }
// while(num<=10)


