class Solution {

    public String encode(List<String> strs) {
        // we want a simple way to encode strings into a string and be able 
        // to read them back into a list
        // we need to cover the 256 ASCII characters and for an improvement 
        // all characters
        // one possible way is to define how many characters to read for every string.
        StringBuilder stringBuilder= new StringBuilder();
        for(String str : strs){
            stringBuilder.append(":" + str.length() + ":");
            stringBuilder.append(str);
        }
        return stringBuilder.toString();
    }

    public List<String> decode(String str) {
        // for decoding we want to get the length of the string 
        // then get substring with the extracted length
        // 1- extract the length
        // 2- extract the string with the given length
        List<String> decoded = new ArrayList<>();
        int i=1;
        int len=0;
        StringBuilder sb;
        while(i<str.length()){
            sb= new StringBuilder();
            while(str.charAt(i)!=':'){ // get the number
                sb.append(str.charAt(i));
                i++;
            }
            len= Integer.parseInt(sb.toString());
            i++; //surpassing the limiter ':'
            decoded.add(str.substring(i,i+len));
            i+=len+1; //surpassing the string and the limiter
        }
        return decoded;
    }
}
