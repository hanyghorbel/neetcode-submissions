class Solution {
    public boolean isPalindrome(String s) {
        int i=0, n=s.length()-1;
        while(true){
            if(i>n)
                return true;
            if(!(Character.isLetterOrDigit(s.charAt(i)))){
                i++;
                continue;
            }
            if(!(Character.isLetterOrDigit(s.charAt(n)))){
                n--;
                continue;
            }

            if(Character.toLowerCase(s.charAt(i))!=Character.toLowerCase(s.charAt(n)))
                return false;
            i++;n--;
        }
    }
}
