class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        // convert nums to a set
        const set = new Set(nums);
        let max=0;
        // we want to find the beginning of our sequences. 
        // if nums[i]-1 is not in the set it means it's the beginning of a sequence
        for(let i=0; i< nums.length; i++){
            if(!set.has(nums[i]-1)){ //
                let length=0;
                while(set.has(nums[i]+length)){
                    length++;
                }
                max=Math.max(length, max);
            }
        }
        return max;
    }
}
