

var trap = function(height) {
    const LMax=[]
    const RMax=[]
    let maxLHeight=-Infinity
    let maxRHeight=-Infinity
    for(let i=0;i<height.length;i++){
        maxLHeight= Math.max(height[i],maxLHeight)
        LMax[i] = maxLHeight
    }

    let total=0
    for(let i=height.length-1;i>=0;i--){
        maxRHeight=Math.max(height[i],maxRHeight)
        RMax[i]=maxRHeight
        total+=Math.min(LMax[i],RMax[i])-height[i]  
    }
    return total
};

const height =[0,1,0,2,1,0,1,3,2,1,2,1]

console.log(trap(height))

const height2 =[4,2,0,3,2,5]

console.log(trap(height2))