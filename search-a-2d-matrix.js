/**
 * @param {number[][]} matrix
 * @param {number} target
 * @return {boolean}
 */


function findRowOfTarget(matrix, target){

    let start=0
    let end=matrix.length-1

    while(start<=end){
        
       let mid=Math.floor((start+end)/2)

       if(target>=matrix[mid][0] && target<=matrix[mid][matrix[mid].length-1]){

            return mid
       }
       
       if(target>matrix[mid][0]){
            start = mid+1
       }

       if(target<matrix[mid][0]){
            end = mid-1
       }
    }

    return false

}

function binarySearch(array, target){
    let start=0
    let end=array.length-1

    while(start<=end){
                 
       let mid=Math.floor((start+end)/2)

       if(target==array[mid]){
           
            return true
       }
       
       if(target>array[mid]){
            start = mid+1
       }

       if(target<array[mid]){
            end = mid-1
       }
    }

    return false
}
var searchMatrix = function(matrix, target) {
    
    const row=findRowOfTarget(matrix, target)
    
    if(row===false){
        return false
    }
    return binarySearch(matrix[row],target)

};

//console.log(searchMatrix([[1,3,5,7],[10,11,16,20],[23,30,34,60]],13))

console.log(searchMatrix([[1,3,5,7],[10,11,16,20],[23,30,34,60]],3))