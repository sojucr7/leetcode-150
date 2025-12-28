// Description: Implement a function that encodes an array of strings into a single string and a function that decodes the string back into the original array of strings.
// Example:



function encode(strings){
    let encoded=''      
    strings.forEach(s=>{
        encoded+=(s.length).toString(2).padStart(4, '0')
        encoded+=s
    })
    return encoded
}

function decode(s){ 
    let i=0
    let decoded=[]
    while(i<s.length){
        const lengthDecoded=parseInt(s.substring(i,i+4), 2)
        i+=4
        decoded.push(s.substring(i,i+lengthDecoded))
        i+=lengthDecoded
    }
    return decoded
}

const encoded=encode(['abcdefghij', 'world'])
console.log(encoded)
console.log(decode(encoded))