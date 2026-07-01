// 1. Take string and check if it has any duplicate character or not

let str="abcdefab" 

let s= new Set(str)
// let ans = [...s].join("")
// if(ans ==str){
//     console.log(" duplicates")
// } else {
//     console.log("no duplicates")
// }

// if(str.length==s.size){
//     console.log("No duplicate")
// } else{
//     console.log("Duplicates")
// }



// 2. Take a string of only lower case charackters and check if has all character of english alphabets.

let str1= "abcdefghijklmnopqrstuvwxyz"

let set= new Set(str1)
console.log(set.size)