function permutationInString(s1, s2) {

    let hashMap1 = {}
    let hashMap2 = {}
    for (let i = 0; i < s1.length; i++) {
        if (hashMap1[s1[i]]) {
            hashMap1[s1[i]] += 1
        } else {
            hashMap1[s1[i]] = 1
        }
    }
    for (let i = 0; i <= s2.length; i += 1) {
        let j = i
        if (hashMap2[s2[j]]) {
            hashMap2[s2[j]] += 1
        } else {
            hashMap2[s2[j]] = 1
        }
        hashMap2[s2[i - s1.length]] -= 1
        if (matches(hashMap1, hashMap2)) {
            return true
        }
    }

    return false
}

function matches(hashMap1, hashMap2) {

    for (let i = 0; i < Object.keys(hashMap1).length; i++) {
        const currentChar = Object.keys(hashMap1)[i]
        if (!hashMap2[currentChar] || hashMap2[currentChar] != hashMap1[currentChar]) {
            return false
        }
    }

    return true
}





console.log(permutationInString('ab', 'eidbaooo'))