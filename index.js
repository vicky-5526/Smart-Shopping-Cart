const products = [
  { id: 1, name: "Laptop", price: 45000, stock: 5 },
  { id: 2, name: "Mouse", price: 500, stock: 10 },
  { id: 3, name: "Keyboard", price: 1500, stock: 8 },
  { id: 4, name: "Monitor", price: 12000, stock: 0 },
  { id: 5, name: "Headphones", price: 2000, stock: 6 }
];

const cart = [];

console.log(products[0].name);
console.log(products.length + " products");
for (const item of products) {
  if (item.stock === 0) {
    console.log("Out of stock: " + item.name);
  }
}

console.log("=====DISPLAY ALL PRODUCTS======\n")
function displayProducts() {
  for (const item of products) {
    console.log(item.name + " - Rs." + item.price);
  }
}
displayProducts();

function getProductNames() {
  return products.map(item => item.name);
}
console.log(getProductNames());

function filterByPrice(maxPrice) {
  const affordable = products.filter(item => item.price <= maxPrice);
  for (const item of affordable) {
    console.log(item.name + " - Rs." + item.price);
  }
}
filterByPrice(2000);

function findProduct(id) {
  return products.find(item => item.id === id);
}

const p3 = findProduct(3);
if (p3 !== undefined) {
  console.log(p3);
} else {
  console.log("Product not found");
}

const p100 = findProduct(100);
if (p100 !== undefined) {
  console.log(p100);
} else {
  console.log("Product not found");
}

const inStock = products.filter(item => item.stock > 0);
for (const item of inStock) {
  console.log(item.name);
}

for (const { name, price } of products) {
  console.log(name + " - Rs." + price);
}
const [firstProduct, secondProduct] = products;
console.log("First two products: " + firstProduct.name + ", " + secondProduct.name);

function addToCart(id) {
  const product = findProduct(id);
  if (product === undefined) {
    console.log("Product not found");
    return;
  }
  if (product.stock === 0) {
    console.log("Out of stock");
    return;
  }
  cart.push({ id: product.id, name: product.name, price: product.price });
  product.stock--;
  console.log(product.name + " added to cart.");
}

addToCart(2);
addToCart(3);
addToCart(4);
addToCart(100);

function displayCart() {
  cart.forEach(({ name, price }, index) => {
    console.log((index + 1) + ". " + name + " - Rs." + price);
  });
}
displayCart();

function calculateTotal() {
  let total = 0;
  for (const item of cart) {
    total += item.price;
  }
  return total;
}

function generateBill() {
  const subtotal = calculateTotal();
  const discount = subtotal * 0.1;
  const finalTotal = subtotal - discount;
  console.log("Subtotal: Rs." + subtotal.toFixed(2));
  console.log("Discount (10%): Rs." + discount.toFixed(2));
  console.log("Final total: Rs." + finalTotal.toFixed(2));
}
generateBill();

const getCopy = () => products.map(product => ({ ...product }));

const copy11 = getCopy();
copy11.push({ id: 6, name: "Charger", price: 700, stock: 12 });
console.log(copy11.length, copy11[copy11.length - 1].name);

const copy12 = getCopy();
const removedLast = copy12.pop();
console.log(removedLast.name + " removed; " + copy12.length + " remain");

const copy13 = getCopy();
copy13.unshift({ id: 6, name: "Charger", price: 700, stock: 12 });
console.log(copy13[0].name, copy13.length);

const copy14 = getCopy();
const removedFirst = copy14.shift();
console.log(removedFirst.name + " removed; " + copy14.length + " remain");

const copy15 = getCopy();
const firstThree = copy15.slice(0, 3);
console.log(firstThree.map(p => p.name), copy15.length);

const copy16 = getCopy();
const removedMid = copy16.splice(2, 1);
console.log(copy16.length + " products remain; " + removedMid[0].name + " removed");

const mouseCopy = getCopy()[1];
for (const key in mouseCopy) {
  console.log(key + ": " + mouseCopy[key]);
}

const copy18 = getCopy();
const discounted = copy18.map(product => ({
  ...product,
  price: product.price * 0.9
}));
console.log("Mouse: Rs." + discounted[1].price + "; original price Rs." + copy18[1].price);

const mouseObj = { id: 2, name: "Mouse", price: 500, stock: 10 };
mouseObj.category = "Electronics";
console.log(mouseObj);
mouseObj.price = 550;
console.log(mouseObj);
delete mouseObj.category;
console.log(mouseObj);
