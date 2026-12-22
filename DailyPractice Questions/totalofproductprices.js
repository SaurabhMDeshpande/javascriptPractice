// //Apply transformations and calculations to array elements, and filter elements based on a condition
// //You have an array called productPrices with various product prices.

// Apply a 10% discount to all prices using the map method and store the results in a new array called discountedPrices.

// Use the filter method to create a new array called affordableProducts containing only products priced below $50

// Calculate the total cost of all items in the affordableProducts array using the reduce method.



const productPrices=[92,13,44,56,77,87,66]

const discountedPrices=productPrices.map(productprice=>Math.round(productprice/100*10));
const affordableProducts=discountedPrices.filter(discountedPrice=>discountedPrice<50);
const totalcost= affordableProducts.reduce((sum,affordableProduct)=>sum+affordableProduct,0);


console.log("Discounted Prices:", discountedPrices);
console.log("Affordable Products:", affordableProducts);
console.log("Total Cost of Affordable Products:", totalcost);