/**
 * @param {number[]} piles
 * @param {number} h
 * @return {number}
 */

function canFinish(piles,speed,h){

    let totalEatingSpeed=0
    for(let i=0;i<piles.length;i++){
       totalEatingSpeed+=Math.ceil(piles[i]/speed)
    }

    return totalEatingSpeed<=h
}
var minEatingSpeed = function(piles, h) {
    let left=1
    let right=1
    for(let i=0;i<piles.length;i++){
        right=Math.max(right,piles[i])
    }
    

    while(left<right){
        let mid=Math.floor((left+right)/2)

        if(canFinish(piles,mid,h)){
           right=mid
        }
        else{
            left=mid+1
        }
    }

    return right

};


console.log(minEatingSpeed([3,6,7,11],8))

console.log(minEatingSpeed([30,11,23,4,20],5))

console.log(minEatingSpeed([30,11,23,4,20],6))