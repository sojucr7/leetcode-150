function containsDuplicate(nums) {
    let set = new Set(nums);
    return set.size !== nums.length;
}

console.log(containsDuplicate([1, 2, 3, 1])); // true
console.log(containsDuplicate([1, 2, 3, 4])); // false