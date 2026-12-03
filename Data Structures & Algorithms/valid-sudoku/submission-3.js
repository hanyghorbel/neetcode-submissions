class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        // board is [[]]
        /*
        the easy way to do this is to loop through the elements 
        and verify each one respects the limits
        
        */
        const set = new Set();
        const arrayOfSets = Array.from({ length: 9 }, () => new Set());
        const diagonalSets = Array.from({ length: 9 }, () => new Set());
        let iShift=0;
        let jShift=0;
        for(let i=0;i<board.length;i++){
            iShift=Math.floor(i/3)*3;
            for(let j=0; j<board[0].length;j++){
                jShift=Math.floor(j/3);
                // checking the elements horizentally
                // checking the elements vertically
                if(
                    (set.has(board[i][j]) || 
                    arrayOfSets[j].has(board[i][j]) ||
                    diagonalSets[iShift+jShift].has(board[i][j])
                    ) && board[i][j]!=='.'){
                    return false;}
                set.add(board[i][j]);
                arrayOfSets[j].add(board[i][j])
                diagonalSets[iShift+jShift].add(board[i][j]);
            }
            set.clear();
        }
        return true;
    }
}
