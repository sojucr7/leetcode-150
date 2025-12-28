var longestConsecutive = function(nums) {
    let max = 0
    let set = new Set(nums)
    
    for (let num of set) {
        let counter = 0
        if(!set.has(num - 1)){
            while(set.has(num)){
                counter++
                num++
            }
        }
        max= Math.max(max, counter)
        
    }
    return max
}


const nums = [100,4,200,1,3,2]
console.log(longestConsecutive(nums)) // 4