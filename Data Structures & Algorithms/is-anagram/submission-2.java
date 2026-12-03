class Solution {
    public boolean isAnagram(String s, String t) {
        /*
        we can check if two strings are anagrams by defining two hashmaps 
        we store in each the chars of a string
        and then we check if every character is repeated the same
        any  better way?
        */
        if(s.length()!=t.length())
            return false;
        // time: n + m
        // space: n + m => this needs to be 1 meaning we must not store anything in here
        Map<Character, Integer> mapS= new HashMap<>();
        Map<Character, Integer> mapT= new HashMap<>();
        char[] charsS= s.toCharArray();
        for(char c : charsS){
                mapS.put(c, mapS.getOrDefault(c,0)+1);
        }
        for(char c : t.toCharArray()){
                mapT.put(c, mapT.getOrDefault(c,0)+1);
        }
        for(char c : charsS){
            if(!mapS.get(c).equals(mapT.get(c)))
                return false;
        }
        return true;
    }
}
