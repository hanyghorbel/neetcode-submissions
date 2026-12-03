class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(str) {
        // use two pointers, 1 from the beginning 
        // one from the end
        // loop through the element if a char is not in a-z or A-Z pass
        let start=0, end=str.length-1;
        while(start<end){
            if(!(str[start]>='a' && str[start]<='z')&& 
                !(str[start]>='0' && str[start]<='9')&&
                !(str[start]>='A' && str[start]<='Z')){
                start++;
                continue;
            }
            if(!(str[end]>='a' && str[end]<='z') && 
                !(str[end]>='0' && str[end]<='9') &&
                !(str[end]>='A' && str[end]<='Z')){
                end--;
                continue;
            }
            if(str[start].toLowerCase()!==str[end].toLowerCase())
                return false;
            start++;
            end--;
        }
        return true;
    }
}
