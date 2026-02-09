//used to handle asynchoronous operations
// console.log('start')
// setTimeout(()=>{
//     console.log('javascript')
//     setTimeout(()=>{
//         console.log("php")
//         setTimeout(()=>{
//             console.log('java')
//         },2000)
//     },1000)
// },1000)
// console.log('end')

//.then   .catch    .finally 
// console.log('start')
// const set = (ms)=>{
//       setTimeout(()=>{
//         console.log(`${ms} ms taken`)
//       },ms)
// }
// set(1000)
// console.log('end')


// console.log('start')
// const set = (ms)=>{
//     return new Promise((resolve)=>{
//         setTimeout(()=>{
//             resolve(`${ms} ms taken`)
//         },ms)
//     })
// }
// set(1000).then((msg)=>{
//     console.log(msg)
//     return set(2000)
// })
// .then((msg)=>{
//     console.log(msg)
    
// })
// console.log('end')


// console.log('start')
// const set = (ms)=>{
//     return new Promise((resolve , reject)=>{
//    if (ms<1000){
//     reject(`${ms} ms is smaller than 1000ms`)
//    }else{
//     setTimeout(()=>{
//         resolve(`${ms} ms is taken`)
//     },ms)
//    }
// })
// set(1000).then((msg)=>{
//     console.log(msg)
//     return set(2000)
// })
// .then((msg)=>{
//     console.log(msg)
    
// })
// console.log('end')


// console.log('start')
// const set = (ms)=>{
//     return new Promise((resolve , reject)=>{
//    if (ms<1000){
//     reject(`${ms} ms is smaller than 1000ms`)
//    }else{
//     setTimeout(()=>{
//         resolve(`${ms} ms is taken`)
//     },ms)
//    }
// })
// }
// const time = async()=>{
//     try{
//     let msg= null;
//     msg =  await set(1000);
//     console.log(msg)

//     msg = await set(2000)
//     console.log(msg)

//     msg = await set(900)
//     console.log(msg)
//     }catch(err){
//         console.log(err)
//     }
//     finally{
//         console.log('end')
//     }
// };

// time()

//set interval 
// let i = 0
//  const id = setInterval(()=>{
//     i ++ 
//     console.log('js')
//     if(i ==5){
//       clearInterval(id)
//     }
// },1000)




// DOM manupulation --> document object model
// 1. inline event handling       not recommended 
// Using dom proprties              recommended 
// add event listner             recommended 

let a =  ''
for(let i = 3;i<=5;i++){
  a+='*'
  console.log(a)
   }
  

 

