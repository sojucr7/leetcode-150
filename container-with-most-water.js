/**
 * @param {number[]} height
 * @return {number}
 */
var maxArea = function(container) {
    let left=0

    let right=container.length-1

    let maxArea=-Infinity

    while(left<right){
        const height=Math.min(container[left],container[right])
        area=(right-left)*height
        maxArea=Math.max(maxArea,area)

        if(container[left]<container[right]){
            left++
        }else{
            right--
        }
    }

    return maxArea
};