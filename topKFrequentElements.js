var topKFrequentElements = function(nums,k) {
    let hashMap=new Map()
    for(let num of nums){
        if(hashMap.has(num)){
            hashMap.set(num,hashMap.get(num)+1)
        }else{
            hashMap.set(num,1)
        }

    }
    return [...hashMap].sort((a,b)=>b[1]-a[1]).slice(0,k).map(item=>item[0])
}


console.table(topKFrequentElements([1,1,1,2,2,3],2))