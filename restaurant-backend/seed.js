require("dotenv").config();
const mongoose = require("mongoose");
const MenuItem = require("./models/MenuItem");

const menuItems = [
  {
    name:  "Delicious Pizza",
    price: 14.99,
    desc:  "New York's finest — hand-tossed dough, house tomato sauce, fresh mozzarella.",
    img:   "images/pizza.jpg",
    tag:   "Fan Favorite",
  },
  {
    name:  "Tasty Burger",
    price: 13.99,
    desc:  "100% beef patty, smash-style, with our legendary house sauce.",
    img:   "images/hero-burger.png",
    tag:   "Bestseller",
  },
  {
    name:  "Crispy Fries",
    price: 4.99,
    desc:  "Double-fried, golden brown, perfectly seasoned sea salt finish.",
    img:   "images/frenchFries.jpg",
    tag:   "",
  },
  {
    name:  "Caesar Salad",
    price: 13.99,
    desc:  "Romaine hearts, house-made dressing, shaved parmesan, garlic croutons.",
    img:   "images/salad.jpg",
    tag:   "Chef's Pick",
  },
];

async function seed(){
    try{
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Connected to MongoDB");

        await MenuItem.deleteMany({});
        console.log("Cleared menuitems collections");

        const docs = await MenuItem.insertMany(menuItems);
        console.log(`Seeded ${docs.length} items:\n`);
        docs.forEach((d) => console.log(`   ${d.name} ($${d.price}) _id: ${d._id}`));
        console.log("\n Done!");
    }catch(err){
        console.error("Seed failed:", err.message);
    }finally{
        await mongoose.disconnect();
    }
}

seed();