class Solution {
    public int[] productExceptSelf(int[] nums) {
        /*
        we need to calculate all elements but the ith element each time
        This could be seen as two seperate calculations:
            - calculate values to the left of the ith element
            - calculate values to the right of the ith element
        */
        int len= nums.length;
        int[] left=new int[len];
        int[] right=new int[len];
        int[] res= new int[len];
        left[0]=1;
        right[len-1]=1;
        for(int i=1;i<len;i++){
            left[i]=left[i-1]*nums[i-1];
            right[len-i-1]=right[len-i]*nums[len-i];
        }
        // final countdown
        for(int i=0;i<len; i++){
            res[i]=left[i]*right[i];
        }
        return res;
    }
}  
