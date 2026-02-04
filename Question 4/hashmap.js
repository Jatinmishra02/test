// Q4 - Given an array of integers nums and an integer target, return indices of the two
// numbers such that they add up to target.
// You may assume that each input would have exactly one solution, and you may not use
// the same element twice.
// Example 1:
// Input: strs = nums = [2,7,11,15], target = 9
// Output: [0,1]

// Example 2:
// Input: nums = [3,2,4], target = 6
// Output: [1,2]




function twoSum(nums, target){
    const map = new Map();

    for(let i=0; i<nums.length; i++){
        const needed = target - nums[i];

        if(map.has(needed)){
            return [map.get(needed), i];
        }
        map.set(nums[i], i);
    }
}

//example usage

console.log(twoSum([2,7,11,15], 9)); //[0,1]
console.log(twoSum( [3,2,4], 6)); //[1,2]