class Solution {
    public int[] twoSum(int[] nums, int target) {
        // in the bruteforce we're checking every pair in a n*n loop
        // we can change how we look at the problem by swithcing the focus to the target and using a hash map.
        // for every item, instead of checking a + b = target, we can have
        // a and check if target -b exists and keeping score in a hashmap
        int b=0;
        Map<Integer,Integer> map= new HashMap<>();
        for(int i=0; i<nums.length; i++){
            if(map.containsKey(target - nums[i]))
                return new int[]{map.get(target - nums[i]),i};
            map.put(nums[i], i);
        }
        return null;
        
    }
}
