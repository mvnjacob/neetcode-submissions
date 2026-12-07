class Solution {
    isAnagram(s, t) {
        let first = s.split("");
        let second = t.split("");

        first.sort();
        second.sort();

        if(first.length == second.length){
            return (first.every((value, index) => value === second[index]));
        }else{
            return false
        }
    }
}
