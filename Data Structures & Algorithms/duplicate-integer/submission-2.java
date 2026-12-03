class Solution {
    public boolean hasDuplicate(int[] nums) {
        /* so here we actually want to check for an array and check if any value is repeated. if so return true else false the easiest thing that i see in terms of length of code would be to check if the set converted from the array is of same length as the array. O(N)
        a second possibility is to make a map and checks if the map contains a value until the end of the loop on the array
        */
        Map<Integer,Integer> map= new HashMap<>();
        for(int i=0;i<nums.length; i++){
            if(map.containsKey(nums[i]))
                return true;
            map.put(nums[i], 1);
        }
        return false;
    }
}