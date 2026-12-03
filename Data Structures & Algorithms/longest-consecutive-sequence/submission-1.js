class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        // we can have a simple solution in O(nlogn) by sorting the 
        // array, and loonking for max sequence in O(n).
        // that would make it stil O(nlogn)

        //--------------------------------------------//
        // any other ideas? 
        // no. I'm starting with the first solution I came up with
        if(nums.length===0)
            return 0;
        nums.sort((a,b)=>a-b);
        let max=0;
        let temp=0;
        for(let i=1;i<nums.length; i++){
            if(nums[i]===nums[i-1])
                continue;
            if((nums[i]-nums[i-1])===1){
                temp+=1;
                continue;
            }
            if(temp>max)
                max=temp;
            temp=0;
        }
        if(temp>max)
            max=temp;
        return max+1;
    }
}
