class Solution {
    public int longestConsecutive(int[] nums) {
        Set<Integer> set = Arrays.stream(nums).boxed().collect(Collectors.toSet());
        int longest=0;
        int el=0;
        int length=0;
        for(int i=0; i<nums.length;i++){
            el=nums[i];
            if(!set.contains(el-1)){
                while(set.contains(el+length)){
                    length++;
                }
                longest=Math.max(longest,length);
                length=0;
            }
        }
        return longest;
    }
}
