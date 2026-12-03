class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        // we're gonna define a map
        let map=new Map();
        // we iterate on the nums and we store the target minus nums[i] as key and index as value
        // then we check if we find nums[i] in the map, if so we return the current index and the value
        for(let i=0; i<nums.length; i++){
            if(map.has(nums[i]))
                return [i, map.get(nums[i])];
            else
                map.set(target-nums[i], i)
        }
    }
}
