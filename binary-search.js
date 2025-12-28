/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var search = function(nums, target) {
    
  return binarySearch(0,nums.length-1,nums, target)
};

var binarySearch=function(start,end,nums,target){

  if(start>end) return -1
  let midPoint=Math.floor((start+end)/2)
  if(nums[midPoint]==target) return midPoint

  if(target<nums[midPoint]){
    return binarySearch(start,midPoint-1,nums,target)
  }else{
    return binarySearch(midPoint+1,nums.length-1,nums,target)
  }
};