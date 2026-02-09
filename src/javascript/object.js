//objects in js
// key and value pair
// let obj = {
//     name:'Abhay',
//     age:25,
//     technology:'MERN',
//     phone: 1237635487

// }
// console.log(obj.age)
// for(let i in obj){
//     console.log(obj[i])
// }
// Object.keys(obj).forEach((k)=>{         recommended
//     console.log(k)
// })
// Object.keys(obj).map((k)=>{         // returna new array
//         console.log(k)
//      })

    //  Object.values(obj).forEach((k)=>{         
    //     console.log(k)
    //  })

//    Object.enteries(obj).forEach(([k ,v])=>{           // templet literal use 
//         console.log('${k}:${v}')      
//      })  
// let obj = [{
//         name:'Abhay',
//         age:25,
//         technology:'MERN',
//         phone: 1237635487
    
//     },{
//     name:'Anan',   
//     age:25,
//     technology:'java',
//     phone: 1237635487},
//     {
//     name:'zzz',                          //-ve indexing with at()
//     age:25,
//     technology:'python',
//     phone: 1237635487}
// ]
// obj.map((student)=>){                   //
//     console.log(student)
// }

const students =[{
    name: 'abhay',
    age:20,
    technology:'Mern',
    mumber:987654331
  
},
{
    name: 'anananya',
    age:25,
    technology:'learn',
    mumber:987654331
  
},
{
    name: 'anchal',
    age:30,
    technology:'Java',
    mumber:987654331
  
}];
// console.log(student.name)
// Object.keys(student).map((k)=>){
//     console.log(k)
// }
// Object.values(student).map((k)=>){
//     console.log(k)
// }

// Object.enteries(student).map(([k ,v])=>){
//     console.log('${k} : ${v}')
// }
// students.map((student)=>{
//     console.log(student)
//     Object.entries(student).map(([k]))
// })

students.map((student)=>{
    console.log(student)
    Object.entries(student).map(([k , v ])=>{
        console.log(`${k}: ${v}`)
    }

    )
}
)