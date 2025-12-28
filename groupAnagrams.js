var groupAnagrams = function(strs) {
    let hashMap = new Map();

    for (let element of strs) {
        let charCount = new Array(26).fill(0);
        
        // Count character frequencies
        for (let char of element) {
            charCount[char.charCodeAt(0) - 97]++;
        }
        // Convert to a unique key
        let key = charCount.join("#");  // More efficient than default array-to-string conversion
        // Store in map
        if (hashMap.has(key)) {
            hashMap.get(key).push(element);
        } else {
            hashMap.set(key, [element]);
        }
    }

    return Array.from(hashMap.values());
}

function getLetterIndex(letter) {
    return letter.toLowerCase().charCodeAt(0) - 97;
}

console.table(groupAnagrams(["bdddddddddd","bbbbbbbbbbc"]))