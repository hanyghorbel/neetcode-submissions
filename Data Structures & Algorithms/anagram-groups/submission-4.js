class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const map = new Map();
        // we're gonna loop through each string, we loop on each character
        // we calculate the frequency of the chars
        for(const [i,v] of strs.entries()){
            // building frequeny array for letters
            const arr= Array.from({length: 26}, ()=>0);
            for(const k of v.split('')){
                arr[k.charCodeAt(0)-'a'.charCodeAt(0)]+=1;
            }
            // converting the arr to string
            const arrToStr=arr.join('#');
            // grouping anagrams together
            if(map.has(arrToStr))
                map.get(arrToStr).push(v);
            else
                map.set(arrToStr, [v]);
        }
        console.log(map);
        return Array.from(map.values());
    }
}
