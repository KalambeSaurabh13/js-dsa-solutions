/**
 * @param {number[]} nums
 * @return {number}
 */
var removeDuplicates = function(nums) {
    let slow = 0;
    for(let fast = 0; fast<nums.length; fast++){
        if(slow<2 || nums[fast]!==nums[slow-2]){
            nums[slow] = nums[fast];
            slow++;
        }
    }
    return slow;
};

// --------------------------------------------------------------------------------------------------------------
var removeDuplicates = function(nums) {

    // Points to the next available position
    // Also counts the number of valid elements
    let slow = 0;

    // Traverse every element of the array
    for (let fast = 0; fast < nums.length; fast++) {

        if (
            slow < 2 ||
            nums[fast] !== nums[slow - 2]
        ) {

            // Store the valid element
            // at the slow pointer position
            nums[slow] = nums[fast];

            // Move slow to the next available position
            slow++;
        }

        // If the condition is false,
        // skip the current element.
        // slow will not move.
    }

    // Return the number of valid elements
    return slow;
};
