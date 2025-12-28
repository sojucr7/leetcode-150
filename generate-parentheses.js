function backTrack(open,close,stringBuilder,results,n) {

    if(stringBuilder.length==n*2){
        results.push(stringBuilder)
        return
    }

    if(open<n){
        backTrack(open+1,close,stringBuilder + '(',results,n)
    }

    if(close<open){
        backTrack(open,close+1,stringBuilder + ')',results,n)
    }
}

var generateParenthesis = function(n) {
  const result = [];
  backTrack(0,0,'',result,n)
  return result;
};

console.log(generateParenthesis(2));