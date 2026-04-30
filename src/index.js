import createitem from "./services/item";

const cart =[];

console.log("Welcome to the your shoppe Cart!");

const item1 =  await createItem("hotwheels ferrari", 20.99,1);
const item2 = await createItem("hotwheels lamborghini", 39.99,3);

await cartService.addItem(myCart, item1);
await cartService.addItem(myWhishList,item2);

console.log("Shopee Cart TOTAL IS:");
await cartService.calculateTotal(myCart);

console.log(item2.subtotal());
