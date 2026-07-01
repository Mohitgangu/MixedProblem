// Q1==>  create the object { name,email,age} and rename the key "name" full-name

// let obj={
//     name:"Mohit",
//     email: "jnvmohit@gmail.com",
//     age: 22 

// }

// obj["fairst-name"]=obj.name
// delete obj.name
// console.log(obj)


//Q2=> Take two object and comione bot without using spread or object-assign.

// let obj1={
//     name:"mohit",
//     age:22,
//     city: "agra"
// }
// let obj2={
//     email:"jnvmohit@gmail.com",
//     country:"india"
// }
// // let obj3={obj2 ,...obj1}
// // Object.assign(obj1,obj2)

// let obj3={}
// for(k1 in obj1){
//     let key=k1             //a
//     let value=obj1[k1]      //10
//     obj3[key]=value
// }
// // console.log(obj3)
// for(let k2 in obj2){
//     obj3[k2]=obj2[k2]
// }
// console.log(obj3)

// let a1=["a","b","c"]
// let v1=[10,20,30]
// let obj={}
// for(let i=0; i<a1.length; i++){
//     obj[a1[i]]=v1[i]
// }
// console.log(obj)
// // Q3==> Take two object and combine both without using spread or object assign. but if key alread exists and multiple value sin array.

// let obj1={
//     a:10,
//     b:20,
//     c:30
// }

// let obj2={
//     c:40,
//     e:50,
//     a:60
// }
// // let obj3={}
// // for(t in obj1){
// //     obj3[t]=obj1[t]
// // }
// // // console.log(obj3)

// // for(t in obj2){
// //     obj3[t]=obj2[t]
// // }
// // console.log(obj3)

// for(k in obj2){
//     if(k in obj1){
//      let v1= obj1[k]
//     let v2=obj2[k]
//     obj1[k]= [v1,v2]
//     }
//     else{
//         obj1[k]=obj2[k]
//     }
// }

// console.log(obj1)


// Q4 ==> Take and object and check if a particular value exists or not.

// let obj1={
//     a:10,
//     b:20,
//     c:30
// }

// let obj2={
//     a:40,
//     d:50
// }
// for(k in obj2){
//    if(k in obj1){
//     console.log("exisit");
//     break;
//    } else{
//     console.log("not exisit")
//     break;
//    }
// }
// console.log(obj1)


 // Q5==> Take a nested object and print all its value (nested upto one level).

 let obj={
    a:10,
    b:20,
    c:{
        d:30,
        e:40,
    
    },
    f:50
 }
 let x={}
 for(let key in obj){
    if (typeof (obj[key]) != "object"){
        x[key]= obj[key]
    } else{
        let y = obj[key]
        for(let ky in y){
            x[ky]= y[ky]
        }
    }
 }
 console.log(x)

 // Q6==> 

    // let user={
    //   name:{
    //     first:"mohit",
    //     last:"kumar"
    //   },
    //   address:{
    //     city:"agra",
    //     pincode:283206
    //   },
    //   hobbies:{
    //     first:"coding",
    //     second:"playing"
    //   }
    // }

    // // for(let k in user){
    // //     )
    // // }
    // console.log(typeof(user.name))