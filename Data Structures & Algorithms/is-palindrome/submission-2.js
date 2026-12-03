class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        // use two pointers, 1 from the beginning 
        // one from the end
        // loop through the element if a char is not in a-z or A-Z pass
        let start=0, end=s.length-1;
        const str= s.toLowerCase();
        while(start<end){
            console.log({start, end})
            if(!(str[start]>='a' && str[start]<='z')&& 
                !(str[start]>='0' && str[start]<='9')){
                start++;
                continue;
            }
            if(!(str[end]>='a' && str[end]<='z') && 
                !(str[end]>='0' && str[end]<='9')){
                end--;
                continue;
            }
            if(str[start]!==str[end])
                return false;
            start++;
            end--;
        }
        return true;
    }
}
