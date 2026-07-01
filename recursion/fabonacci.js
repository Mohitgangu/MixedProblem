function fabonacci(N){
    if(N<=0){
        return 0;
    } else if(N==1){
        return 1;
    } else{
        return fabonacci(N-1) + fabonacci(N-2)
    }
}

function printfabonacci(n){
    for(let i=0; i<=n;i++){
        console.log(fabonacci(i))
    }
}
printfabonacci(5)