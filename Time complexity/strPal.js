function isPalindrome(str) {
  //write code here
  let cleaned = str.replace(/[^a-zA-Z]/g, "").toLowerCase();
   let left = 0;
   let right = cleaned.length - 1;
   while (left < right) {
   if (cleaned[left] !== cleaned[right]) {
        return 0; 
        }
        left++;
        right--;
    }

    return 1; 
  
}
let str=" race a car";
console.log(isPalindrome(str))