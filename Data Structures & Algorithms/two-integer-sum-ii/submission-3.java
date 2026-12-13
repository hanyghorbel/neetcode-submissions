class Solution {
    public int[] twoSum(int[] numbers, int target) {
        int pt1=0, pt2=numbers.length-1;
        while(true){
            if(numbers[pt1]+numbers[pt2]==target)
                return new int[]{pt1+1,pt2+1};
            if(numbers[pt1]+numbers[pt2]>target)
                pt2--;
            if(numbers[pt1]+numbers[pt2]<target)
                pt1++;
        }
    }
}
