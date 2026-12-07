class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let value = 0;
        let final = []
        for(let i = 0; i < nums.length; i++){
            final.push(i);
            console.log(final);
            value += nums[i];
            for(let j = i+1; j < nums.length; j++){
                let tempValue = value + nums[j]
                if ((tempValue) === target){
                    console.log("Value: " + value + " | num: " + nums[j]);
                    console.log(tempValue)
                    final.push(j);
                    return final;
                }
            }
            console.log("Run: " + i)
            value = 0;
            final.length = 0;
        }
        return final;
    }
}
