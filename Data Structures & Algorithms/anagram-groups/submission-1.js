class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        // first try: sort the sub strings and then map the string to indexes
        // then return for every index the value in strs
        
        //try 1
        const map=new Map();
        for(const [i,v] of strs.entries()){
            const sortedstr=v.split('').sort().join('');
            if(map.has(sortedstr))
                map.get(sortedstr).push(i);
            else
                map.set(sortedstr, [i]);
        }
        // building the solution
        const sol=Array.from({length: map.size}, ()=>[]);
        let i=0;
        for(const val of map.values()){
            for(const v of val){
                sol[i].push(strs[v]);
            }
            i++;
        }
        return sol;
    }
}
