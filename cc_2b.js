// Coding Challenge 2b

// Code goes here

let itemName = "Converse Sneaker";
let unitCost = 18.00;
let currentStock = 275;
let reorderLevel = 200;
let targetStock = 900; 
let weeklyDemand = 600;
let supplierLeadTimeWeeks = 1; 

let weeksOfCover = weeklyDemand > 0 ? currentStock / weeklyDemand : Infinity;
let stockDeficit = Math.max(0, targetStock - currentStock);
let reorderQuantity = (currentStock <= reorderLevel || weeksOfCover <supplierLeadTimeWeeks) ? Math.ceil(stockDeficit) : 0;
let estimatedReorderCost = reorderQuantity * unitCost; 
let reorderNow = currentStock <= reorderLevel || weeksOfCover < supplierLeadTimeWeeks; 

console.log("Item Name:" + itemName);
console.log("Weeks of Cover:" + weeksOfCover.toFixed(2));
console.log("Reorder Now?:" + reorderNow);
console.log("Recommended Reorder Quantity:" + reorderQuantity);
console.log("Estimated Cost: $" + estimatedReorderCost.toFixed(2));
