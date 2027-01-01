// Example 1:

// Input: nums = [1,2,3,4,5,6,7], k = 3
// Output: [5,6,7,1,2,3,4]
// Explanation:
// rotate 1 steps to the right: [7,1,2,3,4,5,6]
// rotate 2 steps to the right: [6,7,1,2,3,4,5]
// rotate 3 steps to the right: [5,6,7,1,2,3,4]

// Time complexity: O(n)
// Space complexity: O(1)
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {void} Do not return anything, modify nums in-place instead.
 */
function rotate(nums, k) {
  k %= nums.length;

  reverse(nums, 0, nums.length - 1);
  reverse(nums, 0, k - 1);
  reverse(nums, k, nums.length - 1);
}

function reverse(arr, start, end) {
  while (start < end) {
    [arr[start], arr[end]] = [arr[end], arr[start]];
    start++;
    end--;
  }
}

// ---------------------------------------------------------------------------------------------------


var rotate = function(nums, k) {
    let n = nums.length;

    // If the array has 0 or 1 element, no rotation is needed
    if (n <= 1) return;

    // Handle cases where k is greater than the array length
    k = k % n;

    // Step 1: Reverse the entire array
    reverse(nums, 0, n - 1);

    // Step 2: Reverse the first k elements
    reverse(nums, 0, k - 1);

    // Step 3: Reverse the remaining elements
    reverse(nums, k, n - 1);
};

// Helper function to reverse a portion of the array
function reverse(arr, start, end) {

    // Continue until the two pointers meet
    while (start < end) {

        // Swap the elements at start and end
        [arr[start], arr[end]] = [arr[end], arr[start]];

        // Move both pointers towards the center
        start++;
        end--;
    }
}
