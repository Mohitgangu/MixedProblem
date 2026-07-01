

let obj1= {
    a:10,
    b:20,
    c:30
}

let obj2={
     f:10,
    d:20,
    e:30
}
let x= Object.assign(obj1,obj2)  // refrence copy obj1 me ho jayegi obj2 ki
Object.assign(obj1,obj2)

console.log(obj1)
console.log(x==obj1)