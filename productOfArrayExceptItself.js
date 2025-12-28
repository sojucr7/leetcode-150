var productExceptSelf = function(nums) {
    
    let product1=1
    let product2=1
    let result=[]
    for(let i=0;i<nums.length;i++){
        let prev=nums[i-1]!=undefined?nums[i-1]: 1
        result[i]=prev*product1
        product1=prev*product1
    }

    for(let i=nums.length-1;i>=0;i--){
        let next=nums[i+1]!=undefined?nums[i+1]: 1
        result[i]=result[i] * next*product2
        product2=next*product2
        
    }
    return result
}


console.log(productExceptSelf([-1,1,0,-3,3]))
