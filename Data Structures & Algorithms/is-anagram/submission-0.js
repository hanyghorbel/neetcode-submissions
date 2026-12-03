class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if(s.length!==t.length)
            return false;
        let map1= this.stringToMap(s);
        let map2=  this.stringToMap(t);
        for(let key of map1.keys()){
            if(map1.get(key)!==map2.get(key))
                return false;
        }
        return true;
    }
    stringToMap(s){
        let map= new Map()
        for(let el of s){
            if(map.has(el))
                map.set(el,map.get(el)+1);
            else
                map.set(el,1);
        }
        return map;
    }
}
