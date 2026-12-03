class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        let s="";
        for(const str of strs){
            return strs.map(s => `${s.length}#${s}`).join('');
            s+=str.length + '#' + str;
        }
        return s;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {// hello world => 5#hello5#world
        // we start from the beginning a take the length encoded eachtime
        const strArray=[];
        let i=0;
        let start=0;
        let number="";
        while(i<str.length){
            if(str[i]==="#"){
                start=i+1;
                number=Number(number);
                strArray.push(str.slice(start, start+number));
                i+=number+1;
                number="";
            }
            number+=str[i];
            i++;
            
        }
        return strArray;
    }
}
