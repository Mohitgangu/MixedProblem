let arr=[10,20,30,40,50,60,70,80]

let start=0;
let end= arr.length-1

let x=80;
flag = true
while(start<=end){
    let mid= Math.floor((start + end)/2); //50

    if( arr[mid]==x){
        console.log("number found", mid);
        flag= false
        break
    }
    else if(x < arr[mid]){
        end= mid -1;
    }
    else if(x > arr[mid]){
        start = mid + 1;
    }
}

  if(flag){
        console.log("not found");
    }