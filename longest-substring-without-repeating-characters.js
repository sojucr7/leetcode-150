/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function(s) {
        
     let length=0
     let p1=0
     let p2=0
     let visited=new Set()
     for(let i=0;i<s.length;i++){
        while(visited.has(s[i])){            
            visited.delete(s[p1])
            p1++
        }
        visited.add(s[i])
        length=Math.max(length,(p2-p1)+1)
        p2++
     }

     return length
};