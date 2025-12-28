var dailyTemperatures = function(temperatures) {
    let output =new Array(temperatures.length)
    
    let stack=[]

    for(let i=0;i<temperatures.length;i++){

        while(stack.length>0 && temperatures[i]-temperatures[stack[stack.length-1]]>0){
            const prevIndex = stack.pop();
            output[prevIndex] = i - prevIndex; // days to wait

        }

         stack.push(i)
       
    }

    return output
}


let temperatures = [73,74,75,71,69,72,76,73]

console.log(dailyTemperatures(temperatures))