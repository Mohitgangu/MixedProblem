
function prime(n , k=1, count=0){
if(k>n){
    if(count==2){
        console.log("Prime")
    }else {
        console.log("Not prime")
    }
    return 
}
// count=0;
if( n%k ==0){
    count++
}                                                                      
    prime(n, k+1, count)
}
prime(7)
prime(5)
prime(8)
prime(6)
prime(3)