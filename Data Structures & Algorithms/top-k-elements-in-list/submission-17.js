class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const arr= new Array(k);
        const map= new Map();// we'd store the element as key, and occ as value
        for(let i=0; i<nums.length;i++){
            const el= map.get(nums[i]) || 0;
            map.set(nums[i], el+1);
        }
        for(let [key, value] of map.entries()){
            (arr[value] ??=[]).push(key);
        }
        const result=[];
        let i=arr.length;
        while(k>0 && i>0){
            if(arr[i]){
                result.push(...arr[i]);
                k-=arr[i].length;} // k sert comme top elements à prendre
            i--; // i sert comme index
        }
        return result;
    }
}
