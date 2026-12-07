class Solution {
    public boolean isValidSudoku(char[][] board) {
        int[] countRow = new int[10];
        int[] countCol= new int[10];
        Map<Integer,Set<Integer>> map= new HashMap<>();
        for(int i=0; i<9;i++){
            map.put(i, new HashSet<>());
        }

        for(int i=0; i<board.length;i++){
            for(int j=0; j<board[0].length;j++){

                char c=board[i][j];
                char cj=board[j][i];
                int n= c -'0';

                if(c!='.'){
                    // check for rows
                    if(countRow[n]!=0)
                        return false;
                    countRow[n]+=1;
                    int index= (i/3)*3 + j/3; 
                    if(map.get(index).contains(n))
                        return false;
                    map.get(index).add(n);
                }
                if(cj!='.'){
                    int nj= cj -'0';
                    // check for columns
                    if(countCol[nj]!=0)
                        return false;
                    countCol[nj]+=1;
                }
            }
            Arrays.fill(countRow,0);
            Arrays.fill(countCol,0);
        }
        return true;
    }
}
