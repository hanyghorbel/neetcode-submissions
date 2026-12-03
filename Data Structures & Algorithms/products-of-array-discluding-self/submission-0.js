class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        const arr=[];
        let n = nums.reduce((acc,cur,index)=>{
            if(cur===0){
                acc.indexForVal0.add(index);
                return acc;}
            acc.product*=cur;
            return acc;
        },{product:1, indexForVal0 : new Set()});
        if(n.indexForVal0.size>1)
            return nums.map(el => 0);
        for(let i=0; i<nums.length; i++){
            if(n.indexForVal0.size===1){
                if(n.indexForVal0.has(i)) // nums[i] is 0
                    arr.push(n.product);
                else
                    arr.push(0);
            }
            else
                arr.push(n.product/nums[i]); // nums[i] != 0, we can divide
        }
        return arr;
    }
}
