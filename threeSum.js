var twoSum = function(numbers, target,leftIndex) {
    let left=leftIndex
    let right=numbers.length-1
    let results=[]
    while(left<right){

        if(numbers[left]+numbers[right]==target){
            results.push([numbers[left],numbers[right]])
            while (left < right && numbers[left] === numbers[left + 1]) left++;
            // Skip duplicate right elements
            while (left < right && numbers[right] === numbers[right - 1]) right--;
            left++;
            right--;
            
        }

        if(numbers[left]+numbers[right]>target){
            right--
        }

        if(numbers[left]+numbers[right]<target){
            left++
        }
    }
    return results
}

var threeSum = function(nums) {
    let results=[]
    nums.sort((a,b)=>a-b)
    for (let i = 0; i < nums.length - 2; i++) {
        if (i > 0 && nums[i] === nums[i - 1]) continue; // Skip duplicates

        let pairs = twoSum(nums, -nums[i], i + 1);
        for (let pair of pairs) {
            results.push([nums[i], ...pair]);
        }
    }
    return results
}

const nums = [-1,0,1,2,-1,-4,-2,-3,3,0,4]

console.table(threeSum(nums)); 