function factor(n, i=1){
 if(i>n){
    return;
 }
    if(n%i==0){
        console.log(i)
    }
    factor(n, i+1)
}
factor(12)