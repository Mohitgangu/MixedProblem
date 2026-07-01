
// function hello(a){                     // parameter

//     console.log(a)

// }

// // hello(10)                               // arguement
//  function hii(){
//     return 100
//  }
//  hello(hii())


// function hello(a){                     // parameter
// console.log("start of function")
//     console.log(a)

// }

// // hello(10)                               // arguement
//  function hii(){
//     console.log("Ramesh")
//     return 100
//  }
// //  hello(hii()) 
// //                                      // this is no call back
// let x= hii()
// console.log(x, typeof x)


// function hello(n,fun){
//     //  n=10
//     // fun  = () =>{console.log("hiiiiiiiii")}
//     // fun = () => {return 100000}
    
//     console.log("function", fun)

//     console.log("n",n)
//    console.log(fun()) 
// }

// // let hii = () =>{console.log("hiiiiiiiii")}

// let hii = () => {return 100000}
// let x=10;
// hello(x,hii)

function hello(n,fun){

    console.log("function", fun);

    console.log("n", n)
    fun()
}

hello(10, () => {console.log("Ramesh")})

