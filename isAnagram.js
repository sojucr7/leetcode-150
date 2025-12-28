function isAnagram(s1,s2){

    if(s1.length!=s2.length){
        return false
    }

    let alphabetsCount=new Array(26).fill(0)

    for(let i=0;i<s1.length;i++){
        alphabetsCount[getLetterIndex(s1[i])]++
        alphabetsCount[getLetterIndex(s2[i])]--
    }


    return alphabetsCount.every((count)=>{
        return count==0
    })

}

function getLetterIndex(letter) {
    return letter.toLowerCase().charCodeAt(0) - 97;
}


console.log(isAnagram('geeks','kseeg'))
console.log(isAnagram('allergy','allergic'))