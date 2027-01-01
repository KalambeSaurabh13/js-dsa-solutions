// Time complexity O(n)  Space complexity O(1)


/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function(prices) {
    let minPrice = Infinity;
    let maxProfit = 0;
    for(let price of prices){
        if(price<minPrice){
            minPrice = price
        }else{
            maxProfit = Math.max(maxProfit,price - minPrice)
        }
    }
    return maxProfit;
};
// --------------------------------------------------------------------------------


var maxProfit = function(prices) {

    // Stores the lowest stock price encountered so far
    let minPrice = Infinity;

    // Stores the maximum profit found so far
    let maxProfit = 0;

    // Traverse each stock price in the array
    for (let price of prices) {

        // If today's price is lower than our minimum price,
        // update the minimum buying price
        if (price < minPrice) {

            minPrice = price;

        } else {

            // Calculate profit if we sell at today's price
            // and update maxProfit if this is the best profit so far
            maxProfit = Math.max(maxProfit, price - minPrice);
        }
    }

    // Return the maximum profit possible
    return maxProfit;
};
console.log(maxProfit([7,1,5,3,6,4])) // 5
