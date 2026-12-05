class Solution {
    public int[] topKFrequent(int[] nums, int k) {
        // Using bucket sort
        // I'll need:
        // 1- a map to map the number to its occurrrence
        // 2- a list of list of size the length of nums where i would put
        // the element at ts occurrence index
        // 3- map every element in the map to its position in the array
        // map num: occ ; array Occ: list containing the number
        // 4- loop through and add the findings to the result array
        Map<Integer, Integer> map = new HashMap<>();
        for(int num : nums){
            map.put(num, map.getOrDefault(num, 0)+1);
        }// 1 done
        List<Integer>[] rows = new List[nums.length+1];
        for (int i = 0; i < rows.length; i++) {
            rows[i] = new ArrayList<>();
        }//2 done
        for(int num : map.keySet()){
            int occ = map.get(num);
            rows[occ].add(num);
        }// 3 done
        List<Integer> resultArr = new ArrayList<>();
        int i=rows.length-1;
        while(k>0 && i >0){
            if(rows[i]!=null){
                resultArr.addAll(rows[i]);
                k-=rows[i].size();
            }
            i--;
        }
        return resultArr.stream().mapToInt(Integer::intValue).toArray();
    }
}
