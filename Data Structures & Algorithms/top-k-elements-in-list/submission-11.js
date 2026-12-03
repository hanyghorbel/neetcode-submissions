class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        // bismillah
        const map= new Map();
        // n time
        for(let i=0;i<nums.length; i++){
            const el=map.get(nums[i]);
            if(!el)
                map.set(nums[i], 1);
            else
                map.set(nums[i],el+1);
        }
        const arr=[... new Set(nums)].sort((a,b)=>map.get(b)-map.get(a));
        console.log(arr)
        const sol= []
        for(let i=0; i<k;i++){
            sol.push(arr[i]);
        }
        return sol;
    }
}
