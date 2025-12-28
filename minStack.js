var MinStack = function() {
    this.values=[]
};

/** 
 * @param {number} val
 * @return {void}
 */
MinStack.prototype.push = function(val) {
    
    this.values.push([val,Math.min(this.getMin(),val)])
};

/**
 * @return {void}
 */
MinStack.prototype.pop = function() {
    this.values.pop()
};

/**
 * @return {number}
 */
MinStack.prototype.top = function() {
    return this.values[this.values.length-1][0]
};

/**
 * @return {number}
 */
MinStack.prototype.getMin = function() {
    return this.values.length?this.values[this.values.length-1][1]:Infinity
};

minStack = new MinStack();
minStack.push(-2);
minStack.push(0);
minStack.push(-1);
console.log(minStack.getMin()); // return -3

console.log(minStack.top());    // return 0
minStack.pop();
console.log(minStack.getMin()); // return -2