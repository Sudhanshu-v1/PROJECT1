console.log("this is js")
// Datatypes in js =>primitive and non primitive
//Primitive data types in js(7)
//number , string, boolean, undefined, null, bigint , symbol
//(N,N,S ,S,B, B,U) 

//var , let , const
// var => functional scope can be redeclared and reassigned
// let => blocked scope ||||  can  not be redeclared and can be initialised
// const => blocked scope

//function test(){ 
//     let num = 10
//     {
//         let num = 20
//         console.log(num)
//     }
//     console.log(num)
// }
// test()
// const num =10
// num= 20
// console.log(num)

// let n1 = null
// let res = n ==n1
// console.log(res)

//var
// var a = 10;
// var a = 20;   allowed
// console.log(a)

//let 
// let a = 10;
// a = 20;            allowed
// console.log(a)

// let a =10
// let a = 20          not allowed
// console.log(a)

//Const
//const a = 10;    not allowed
// const a = 20;

// Premitive data types
//Numbers

// let a = 10.6;
// console.log(typeof a);

//String
// let a ='solitaire 01'       numbers written in string are not used for atithmetic 
// console.log(typeof (a))

//undefined
// let a
// console.log(typeof (a))

// null
// let a = null
// console.log(typeof (a))   output will be object 

//Boolean 
// let isStudent = 'true'
// console.log(typeof (isStudent))    it is string 
// isStudent = true
// console.log(typeof (isStudent))        it is boolean

// Bigint
// let a = 73693087130861084610386n;
// console.log(typeof (a)) 

//Symbol
// let n = symbol('id')     very rarely used   
