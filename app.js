const mainStoreInventory = [
  { name: "Laptop", price: 1200, stock: 5 },
  { name: "Mouse", price: 25, stock: 0 },
  { name: "Keyboard", price: 100, stock: 12 },
];
const acquiredStoreInventory = [
  { name: "Monitor", price: 300, stock: 8 },
  { name: "Headphones", price: 50, stock: 0 },
  { name: "Webcam", price: 75, stock: 20 },
];

let unifiedInventory = [...mainStoreInventory, ...acquiredStoreInventory];
// console.log(unifiedInventory);

let inStockItems = unifiedInventory.filter((element, index) => {
  return element.stock > 0;
});
console.log(inStockItems);

let discountedInventory = inStockItems.map((element) => {
  console.log(element.price);

  return {
    ...element,
    discountedPrice: element.price - element.price * 0.1,
  };
});
console.log(discountedInventory);

let totalValue = discountedInventory.reduce((acc, val) => {
  console.log(acc);
  console.log(val);
  let priceToPay = val.discountedPrice * val.stock;
  console.log(priceToPay);
  return acc + priceToPay;
}, 0);
console.log(totalValue);
