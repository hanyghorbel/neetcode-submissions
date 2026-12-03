class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        /*
        we have a list of strings
        i need to compare every character in every string to the characters 
        of the other string
        tip: i can use a map for every string, store the number of chars
        then for every map.
        another idea: i can use sorting to get all strings with same sort.
        then, create a map to store the string as key and the indices of the 
        strings as the value (an array).
        then return for every map key an array with values of the indices.
        */
        const sorted = strs.map(str => str.split('').sort().join(''));
        let map = new Map();
        for(let i=0;i<sorted.length;i++){
            if(map.has(sorted[i]))
                // map.set(sorted[i], [...map.get(sorted[i]),i]);
                map.get(sorted[i]).push(i);
            else
                map.set(sorted[i], [i]);
        }
        //finally our return table
        let arr =[]
        for(let key of map.keys()){
            const temp=[];
            for(let i of map.get(key)){
                temp.push(strs[i]);
            }
            arr.push(temp);
        }
        return arr;
    }
}
