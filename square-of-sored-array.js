var sortedSquares = function(nums) {
  let n = nums.length;
  let result = new Array(n);

  let left = 0;
  let right = n - 1;
  let pos = n - 1;

  while(left<=right){
    const leftSq=nums[left]*nums[left]
    const rightSq=nums[right]*nums[right]

    if(leftSq>rightSq){
      result[pos]=leftSq
      left++
    }else{
      result[pos]=rightSq
      right--
    }
    pos--
  }
  return result
};

const nums = [-7,-3,2,3,11]
console.log(sortedSquares(nums))