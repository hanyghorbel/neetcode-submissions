class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        const len= nums.length;
        const prefix=[1];
        const suffix=[1];
        for(let i=1;i<len; i++){
            prefix.push(prefix[i-1]*nums[i-1]);
        }
        for(let i=1;i<len; i++){
            suffix.push(suffix[i-1]*nums[len-i]);
        }
        return prefix.map((el,i)=>el*suffix[len - i- 1]);
    }
}
