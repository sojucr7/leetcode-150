/**
 * @param {string[]} tokens
 * @return {number}
 */

function isOperator(input){
    return ['+','-','*','/'].includes(input)
}

var evalRPN = function(tokens) {
    let stack = [];

    for (let i = 0; i < tokens.length; i++) {
        let token = tokens[i];

        if (!isOperator(token)) {
            stack.push(Number(token)); // Convert to number immediately
        } else {
            let operand1 = stack.pop();
            let operand2 = stack.pop();
            let result = 0;

            if (token === '+') {
                result = operand2 + operand1;
            } else if (token === '-') {
                result = operand2 - operand1;
            } else if (token === '*') {
                result = operand2 * operand1;
            } else if (token === '/') {
                // Truncate towards zero
                result = operand2 / operand1;
                if (result < 0) {
                    result = Math.ceil(result);
                } else {
                    result = Math.floor(result);
                }
            }
            stack.push(result);
        }
    }

    return stack.pop();
};



let tokens = ["2","1","+","3","*"]

console.log(evalRPN(tokens))

let tokens2 = ["4","13","5","/","+"]

console.log(evalRPN(tokens2))

let tokens3 = ["10","6","9","3","+","-11","*","/","*","17","+","5","+"]

console.log(evalRPN(tokens3))