class Solution {
    public List<List<String>> groupAnagrams(String[] strs) {
        // we're gonna use a count array to define the key for the element
        int[] count; 
        Map<String,List<String>> map= new HashMap<>();
        for(String str : strs){
            count = new int[26]; // a -> 0, b->1
            for(char c : str.toCharArray()){
                count[c - 'a']+=1;
            }
            String key = Arrays.toString(count);
            List<String> list = map.getOrDefault(key, new ArrayList<>());
            list.add(str);
            map.put(key, list);
        }
        return new ArrayList<>(map.values());
    }
}
