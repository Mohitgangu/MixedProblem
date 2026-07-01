                                // ==> Frequency Count 

// let arr= [10,20,30,10,20,30,40,50,10,60,40,70];

// let map= new Map();

// for( let t of arr){

//     if(map.has(t)){
//     let prevValue= map.get(t)
//     map.set(t, prevValue+1)
//     } else{
//         map.set(t,1)
//     }
// }
// console.log(map)


let arr = [10,1,4,5,3,7,9,11]

let sum=7
// let sum=6

let map= new Map()   // map lagne ka krn sesrching ko reduce krne ke lie hai

for(let t of arr){
  map.set(t,1)            // for adding value

}

for(let t of arr){
    let firstNum= t;
    let secondNum= sum - firstNum;
   if( map.has(secondNum)==true){
    console.log(firstNum, secondNum)
   }
}
