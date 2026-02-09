//Arrays in java script =>
//let a = [] heterogenous = can store multiple data types in same array 
// -ve indexing is not supported in js
//array mrthods
//1. add / remove elements 
// let arr =[ 10, 20 , 30 , 40 , 50] // state mutability
// let res = arr.push(60)
// console.log(arr)

// let arr =[ 10, 20 , 30 , 40 , 50]
// let res =arr.indexOf(20)
// console.log(res)

//iteration impppppppp
// map => always return new array
// in js for each is a array method
// let arr =[ 10, 20 , 30 , 40 , 50]
// arr.forEach(element => {
//     console.log(element)
// });

// let arr =[ 10, 20 , 30 , 40 , 50]
// let res = arr.map(element=>console.log(element))

//filter
// let arr =[ 1, 2 , 3 , 4 , 5,6 , 7, 8,9, 10]
// let res = arr.filter((a)=>a%2==0)
// console.log(res)

//redude
// let arr =[ 10, 20 , 30 , 40 , 50]     returns single value
// let res = arr.reduce((a,b)=>a+b)
// console.log(res)

//splice => array_name.splice(startindex,delete_count,add_items,....,....,...)
// let arr =[ 10, 20 , 30 , 40 , 50]
// let res = arr.splice(2,0,500)
// console.log(res)
// console.log(arr)

//slice => array_name.slice(startindex,end index)
// let arr =[ 10, 20 , 30 , 40 , 50, 60 ,70 ,80 ,90]
// let res = arr.slice(1,4)
// console.log(res)
// console.log(arr)

//sort 
// let arr =[ 10, 20 , 30 , 40 , 50, 60 ,70 ,80 ,90 ,1,2,3,4,5,6,7,8,9,88]
// let res = arr.sort((a,b)=>a-b)    // b-a for decending
// console.log(res)

//reverse 
// let arr =[ 10, 20 , 30 , 40 , 50, 60 ,70 ,80 ,90 ,1,2,3,4,5,6,7,8,9,88]
// let res  = arr.reverse()
// console.log(res)

//join
// let arr =[ 10, 20 , 30 , 40 , 50, 60 ,70 ,80 ,90 ,1,2,3,4,5,6,7,8,9,88]  to string
// let res = arr.join('-')
// console.log(res)

// let arr =[ 10, 20 , 30 , 40 , 50, 60 ,70 ,80 ,90 ,1,2,3,4,5,6,7,8,9,88]
// let res = Array.isArray(arr)
// console.log(res)

// let arr =Array.of(10,20,30,40,50)
// console.log(arr)

//loop based questions 

// to print numbers from 1 to 10
// for(let a= 0 ;a<=10; a++)
// console.log(a)

//to print even no between 1 and 10 
// for(let a= 0 ;a<=10; a++)
// if(a%2==0){
//     console.log(a)
// }

// find the sum of first 50 natural numbers 
// let total=0
// for(let a = 1;a<=50; a++){
//   total= total + a
// }
// console.log(total)

// print multiplication table of 5 
// let multi;
// for(let a= 0 ;a<=10; a++){
// multi = a*5
// console.log(multi)
// }

// count how many digits are in a number 
// let number = 123475747;
// let count=0
// while(number >0){
//     number = Math.floor(number/10)
//     count++;  
// }
// console.log(count)


// Array questions:
 // find the largest element in array
//  let arr =[ 10 , 20 ,30 ,40 ,50]
//  let largest = arr[0]
//  for(let a= 1 ; a<arr.length;a++){
//     if (arr[a]>largest){
//        largest= arr[a]
//     }
//  }
//  console.log(largest)

// find smallest element in arr
// let arr =[ 50, 20 ,30 ,40 ,10]
// let smallest = arr[0]
// for(let a= 1 ; a<arr.length;a++){
//         if (arr[a]<smallest){
//            smallest= arr[a]
//         }
//      }
//      console.log(smallest)

//find sum of all elements in array 
// let arr =[ 10 , 20 ,30 ,40 ,50]
// let total = arr[0]
// for(let a= 1 ; a<arr.length;a++){
//     total = total+ arr[a]
    
// }
// console.log(total)

// count how many odd and even no are there on array 
// let arr = [ 1,2,3,4,5,6,7,8,9,10,11]
// let even=0;
// let odd=0;
// for (let i = 0; i < arr.length; i++) {
//     let num = arr[i];
// if (num%2===0){
// even++
// }
// else{
// odd++
// }
// }
// console.log( ' even numbers :',even)
// console.log( ' odd numbers:',odd)

// reverse an aray
// let arr =[ 10 , 20 ,30 ,40 ,50]
// let res = arr.reverse()
// console.log(res)


//find 2nd largest element in array
// let largest = arr[0]
// let arr = [10,20,30,40,50]
// for (let a=0; a<arr.length;a++){

// }

 



   

    





