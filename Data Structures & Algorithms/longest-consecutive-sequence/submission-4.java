class Solution {
    public int longestConsecutive(int[] nums) {
        Set<Integer> set = Arrays.stream(nums).boxed().collect(Collectors.toSet());
        int max=0;
        for(int i=0; i<nums.length;i++){
            if(set.contains(nums[i]-1))
                continue;
            int length =0;
            while(set.contains(nums[i]+length)){
                length++;
            }
            max= Math.max(max, length);

        }
        return max;
    }
}
