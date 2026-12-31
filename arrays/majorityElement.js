//  Majority Element
// brut force  
/**
 * @param {number[]} nums
 * @return {number}
 */
var majorityElement = function(nums) {
    let count =0 ;
    let candidate = null;
    for (let num of nums){
        if(count==0){
            candidate = num;
        }
        if(candidate == num){
            count++;
        }else{
            count--
        }
        
    }
    return candidate
};
// ---------------------------------------------------------------------------
/**
 * @param {number[]} nums
 * @return {number}
 */
var majorityElement = function(nums) {
    let count =0 ;
    let candidate = null;
    for (let num of nums){
        if(count==0){
            candidate = num;
        }
        count += (num === candidate) ? 1 : -1;
    }
    return candidate
};

var majorityElement = function(nums) {

    // Stores the voting count
    let count = 0;

    // Stores the current majority candidate
    let candidate = null;

    // Iterate through each element of the array
    for (let num of nums) {

        // If the voting count becomes zero,
        // select the current number as a new candidate
        if (count === 0) {
            candidate = num;
        }

        // If current number matches the candidate,
        // increase count by 1.
        // Otherwise, decrease count by 1.
        count += (num === candidate) ? 1 : -1;
    }

    // Return the final candidate
    return candidate;
};


 
