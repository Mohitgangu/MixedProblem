let s= new Set()


// Set is likely array but no index , no duplicates(value)
console.log(s,typeof(s))
s.add(10)
s.add(11)
s.add(129)  // ignored duplicates value
console.log(s)

console.log(s.has(129))
console.log(s.has(12))           // finde the value having set or not ==> { true , false}

// s.delete(10)                // delete the value
// console.log(s)

// s.clear()
// console.log(s)           // deleted all value in the set 


for(let t of s){
    console.log(t)
}