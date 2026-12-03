class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const map=new Map();
        for(const [i,n] of nums.entries()){
            const t=target-n;
            if(map.has(t))
                return [map.get(t),i];
            map.set(n,i);
        }
        return [];
    }
}
