var lengthOfLongestSubstring = function(s) {
    
     let length=0
     let p1=0
     let p2=0
     let visited=new Set()
     for(let i=0;i<s.length;i++){
        while(visited.has(s[i])){ 
            console.log(p1,s[p1])           
            visited.delete(s[p1])
            p1++
        }
        visited.add(s[i])
        length=Math.max(length,(p2-p1)+1)
        p2++
     }

     return length
};  

console.log(lengthOfLongestSubstring('abcabcbb'))
console.log(lengthOfLongestSubstring('bbbbb'))
console.log(lengthOfLongestSubstring('pwwker'))