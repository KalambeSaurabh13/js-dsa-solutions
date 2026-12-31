var merge = function(nums1, m, nums2, n) {

    // Pointer to the last valid element in nums1
    let i = m - 1;

    // Pointer to the last element in nums2
    let j = n - 1;

    // Pointer to the last available position in nums1
    let k = m + n - 1;

    // Continue until all elements of nums2 are merged
    while (j >= 0) {

        // Check two conditions:
        // 1. There are valid elements remaining in nums1.
        // 2. The current element of nums1 is greater than nums2.
        if (i >= 0 && nums1[i] > nums2[j]) {

            // Place the larger element at the last available position
            nums1[k] = nums1[i];

            // Move the nums1 pointer one position to the left
            i--;

        } else {

            // Place the element from nums2 into nums1
            nums1[k] = nums2[j];

            // Move the nums2 pointer one position to the left
            j--;
        }

        // Move the insertion pointer one position to the left
        k--;
    }
};
