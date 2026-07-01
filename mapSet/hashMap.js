

let map= new Map()             // key and value (object)

map.set("apple",5)
map.set("orange",5)
map.set("banana",5)
map.set("lichtu",5)
map.set("grapes",5)
map.set("apple",50)

// console.log(map)

// console.log(map.get("appleg"))    find the key

// console.log(map.has("orange"))      // find value having or not

// map.delete("apple");

// map.clear()

// console.log(map)

                               // ==>  loop in map

    // for(let t of map){
    //     console.log(t[1])       // [key, value] 
    // }  
    
    for(let t of map.keys()){
        console.log(t)
    }