class Solution {
    isAnagram(s, t) {
        let first = s.split("");
        let second = t.split("");
        if (first.length === second.length){
            for(let i = 0; i < first.length; i++){
                if(second.includes(first[i])){
                    for(let j = 0; j < first.length; j++){
                        if(second[j] === first[i]){
                            second.splice(j, 1);
                            break
                        }
                    }
                    continue;
                }else{
                    return false;
                }
            }
            return true;
        }
        else{
            return false;
        }
    }
}
