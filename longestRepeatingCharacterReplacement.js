var characterReplacement = function(s, k) {
    
    let left=0
    let right=0

    let answer=0
    let occurance=new Array(26).fill(0)
    let maxOccurance=0
    for(let right=0;right<s.length;right++){
        occIndex=s[right].toLowerCase().charCodeAt(0)-97
        maxOccurance=Math.max(maxOccurance,++occurance[occIndex])
        console.log(maxOccurance)
        if(right-left +1 -maxOccurance>k){
            occurance[s[left].toLowerCase().charCodeAt(0)-97]--
            left++
        }

        answer=Math.max(answer,right-left +1)
    }
    return answer
};


console.log(characterReplacement('ABAB',0))
//console.log(characterReplacement('AABABBA',1))