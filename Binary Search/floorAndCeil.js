
// let arr=[2,4,6,8,10]

// // Find floor number if number is not found 
// // find ciel number if number is not found

// let start = 0;
// let end= arr.length-1

// let x=9;
// let floorNumber
// while(start <=end){
//     let mid= Math.floor(( start + end )/2);

//     if(arr[mid]==x){
//         floorNumber =x;
//         break;
//     }
//     else if(x < arr[mid]) {
//         end = mid -1
//     }
//     else if(x > arr[mid]){
//         start = mid + 1;
//         floorNumber= arr[mid]
//     }

//     console.log("Number ", arr.slice(start, end+1))
// }
// console.log(floorNumber)


let arr=[2,4,6,8,10]

// Find floor number if number is not found 
// find ciel number if number is not found

let start = 0;
let end= arr.length-1

let x=3;
let CielNumber
while(start <=end){
    let mid= Math.floor(( start + end )/2);

    if(arr[mid]==x){
        CielNumber =x;
        break;
    }
    else if(x < arr[mid]) {
        end = mid -1
        CielNumber = arr[mid]
    }
    else if(x > arr[mid]){
        start = mid + 1;
        
    }

    console.log("Number ", arr.slice(start, end+1))
}
console.log(CielNumber)
