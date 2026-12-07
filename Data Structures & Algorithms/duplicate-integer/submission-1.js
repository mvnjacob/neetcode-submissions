class Solution {
    hasDuplicate(nums) {
        let flag = false;
        let tempArray = [];
        for(let i = 0; i <= nums.length; i++){
            if(tempArray.includes(nums[i])){
                return true;
            }
            else{
                tempArray.push(nums[i])
            }
        }
        return false;
    }
}
