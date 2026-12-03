class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        // I'm gonna try to implement the bitmask solution. 
        const rows= new Array(9).fill(0) // every integer represents a row;
        const cols= new Array(9).fill(0);
        const squares= new Array(9).fill(0);

        for(let i=0; i<board.length;i++){
            for(let j=0; j<board[0].length; j++){
                const squareIndex=Math.floor(i/3)*3 + Math.floor(j/3);
                const mask= 1 << (board[i][j] -1)

                if(board[i][j]==='.')
                    continue;
                if((rows[i] & mask)!=0 ||
                    (cols[j] & mask)!=0 ||
                    (squares[squareIndex] & mask)!=0)
                    return false;
                
                rows[i] |= mask;
                cols[j] |= mask;
                squares[squareIndex] |= mask;
            }
        }
        return true;
    }
}
