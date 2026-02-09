//used for code reusebality again and again
//types of functions => 
//function declaration , function expression, arrrow function** , anonomous function,function with default parameters,call back functions
// generator function, IIFE function( immediately invoked function expression), recursive finction , methods(function inside object)
// let a = 10
// let b= 20
// let c= a +b
// console.log(c) 
// function test(a, b ){
// let res = a+b 
// return res
// }
//  let sum = test(10 ,20)
//  let sum1 = test(80,20)
//  console.log(sum)
//  console.log(sum1)

//  const sum = function test(a, b ){
//     let res = a+b 
//     return res 
//     }
//     let total = sum(20 ,20)
//     console.log(total)

// arrow function
// const sum =(a, b)=>{ 
//     const res = a+b 
//     return res 
   
// }
// const total = sum (20 , 30)
// console.log(total) 

// IIFE doesnt have reusability
// (function test(a , b){
 
// let res = a+b 
// console.log(res)
// })(10 , 20);

//annomonous
// const sum = function (){       no function name

// }

let num = (x)=>{
    let res;
      if( res = x%2==0 ){
        console.log('even')

      }else{
        console.log('odd')
      }
      return res  
}
let out = num ( 10)
console.log(out)



