var validPalindrome = function(s) {
  let left = 0;
  let right = s.length - 1;
  while (left < right) {
    while(!/^[a-zA-Z0-9]+$/.test(s[left])){
        left++;
    }

    while(!/^[a-zA-Z0-9]+$/.test(s[right])){
        right--;
    }
    
    if (s[left] && s[right] && s[left].toLowerCase() !== s[right].toLowerCase()) {
      return false;
    }
    left++;
    right--;
    
  } 
  return true       
}  

//console.log(validPalindrome("A man, a plan, a canal: Panama"))
//console.log(validPalindrome("race a car"))
console.log(validPalindrome(".,"))