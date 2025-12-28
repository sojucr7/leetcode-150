var moveZeroes = function(nums) {
    let leftPointer=0
    for(let left=0;left<nums.length;left++){
        console.log(nums[left])
        if(nums[left]!=0){
            nums[leftPointer]=nums[left]
            leftPointer++
        }
        
    }

    for(let i=leftPointer;i<nums.length;i++){
            nums[i]=0
        }
    return nums
};

console.log(moveZeroes([0,1,0,3,12]))