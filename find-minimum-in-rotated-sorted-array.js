/**
 * @param {number[]} nums
 * @return {number}
 */
var findMin = function(nums) {
        
    let left=0

    let right=nums.length-1

    let ans=nums[0]

    while(left<=right){

        if(nums[left]<nums[right]){
            ans=Math.min(ans,nums[left])
            break
        }

        let mid=Math.floor((left+right)/2)
         ans=Math.min(ans,nums[mid])
        
        if(nums[left]<=nums[mid]){
            left=mid+1
        }else{
            right=mid-1
        }
    }

    return ans
};

//console.log(findMin([3,4,5,1,2]))
//console.log(findMin([4,5,6,7,0,1,2]))
console.log(findMin([2,1]))