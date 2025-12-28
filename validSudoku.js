var isValidSudoku = function(board) {
        let hashRow = [];
        let hashCol = [];
        let hashBox = [];
        for(let i=0;i<board.length;i++){
            for(let j=0;j<board[0].length;j++){
                if(board[i][j] != '.'){
                    let num=board[i][j]
                    const row=Math.floor(i/3)
                    const col=Math.floor(j/3)
                    if(!hashRow[i]){
                        hashRow[i]=[]
                    }
                    if(!hashCol[j]){
                        hashCol[j]=[]
                    }
                    if(!hashBox[`${row}${col}`]){
                        hashBox[`${row}${col}`]=[]
                    }
                    if(hashRow[i][num] || hashCol[j][num] || hashBox[`${row}${col}`][num]){
                     return false;
                    }
                    hashRow[i][num] = true;
                    hashCol[j][num] = true;
                    hashBox[`${row}${col}`][num] = true;
                }
            }
        }
        return true; 
}  



const board = 
[["5","3",".",".","7",".",".",".","."]
,["6",".",".","1","9","5",".",".","."]
,[".","9","8",".",".",".",".","6","."]
,["8",".",".",".","6",".",".",".","3"]
,["4",".",".","8",".","3",".",".","1"]
,["7",".",".",".","2",".",".",".","6"]
,[".","6",".",".",".",".","2","8","."]
,[".",".",".","4","1","9",".",".","5"]
,[".",".",".",".","8",".",".","7","9"]]

console.log(isValidSudoku(board))