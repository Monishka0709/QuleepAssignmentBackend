import mongoose from "mongoose";
import dotenv from "dotenv";
import productModel from "./models/productModel.js";

dotenv.config();


  const products = [
  {
    name: "Wooden Chair",
    category: "Furniture",
    price: 2999,
    description: "Modern wooden chair with premium finish.",
    imageUrl:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
    otherImages: [
      "https://images.unsplash.com/photo-1519947486511-46149fa0a254",
      "https://images.unsplash.com/photo-1549187774-b4e9b0445b41",
      "https://images.unsplash.com/photo-1582582429416-47a60c1f6f92"
    ]
  },

  {
    name: "Office Desk",
    category: "Furniture",
    price: 7999,
    description: "Spacious office desk with storage drawers.",
    imageUrl:
      "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd",
    otherImages: [
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72",
      "https://images.unsplash.com/photo-1497215842964-222b430dc094",
      "https://images.unsplash.com/photo-1497366412874-3415097a27e7"
    ]
  },

  {
    name: "Gaming Laptop",
    category: "Electronics",
    price: 74999,
    description: "High-performance gaming laptop with RTX graphics.",
    imageUrl:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853",
    otherImages: [
      "https://images.unsplash.com/photo-1517336714739-489689fd1ca8",
      "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2",
      "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6"
    ]
  },

  {
    name: "Wireless Headphones",
    category: "Electronics",
    price: 4999,
    description: "Noise-cancelling wireless headphones.",
    imageUrl:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
    otherImages: [
      "https://images.unsplash.com/photo-1484704849700-f032a568e944",
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b",
      "https://images.unsplash.com/photo-1577174881658-0f30ed549adc"
    ]
  },

  {
    name: "Smart Watch",
    category: "Electronics",
    price: 8999,
    description: "Fitness tracking smartwatch with AMOLED display.",
    imageUrl:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
    otherImages: [
      "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9",
      "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1",
      "https://images.unsplash.com/photo-1544117519-31a4b719223d"
    ]
  },

  {
    name: "Leather Sofa",
    category: "Furniture",
    price: 24999,
    description: "Luxury leather sofa for modern living rooms.",
    imageUrl:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc",
    otherImages: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e",
      "https://images.unsplash.com/photo-1484101403633-562f891dc89a"
    ]
  },

  {
    name: "Mountain Bicycle",
    category: "Sports",
    price: 18999,
    description: "Durable mountain bicycle for outdoor adventures.",
    imageUrl:
      "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8",
    otherImages: [
      "https://images.unsplash.com/photo-1511994298241-608e28f14fde",
      "https://images.unsplash.com/photo-1541625602330-2277a4c46182",
      "https://images.unsplash.com/photo-1485965120184-e220f721d03e"
    ]
  },

  {
    name: "Running Shoes",
    category: "Fashion",
    price: 3499,
    description: "Lightweight running shoes for everyday comfort.",
    imageUrl:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    otherImages: [
      "https://images.unsplash.com/photo-1460353581641-37baddab0fa2",
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519",
      "https://images.unsplash.com/photo-1549298916-b41d501d3772"
    ]
  },

  {
    name: "Coffee Maker",
    category: "Home Appliances",
    price: 5999,
    description: "Automatic coffee maker with timer function.",
    imageUrl:
      "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6",
    otherImages: [
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085",
      "https://images.unsplash.com/photo-1445116572660-236099ec97a0",
      "https://images.unsplash.com/photo-1459755486867-b55449bb39ff"
    ]
  },

  {
    name: "DSLR Camera",
    category: "Electronics",
    price: 55999,
    description: "Professional DSLR camera for photography enthusiasts.",
    imageUrl:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32",
    otherImages: [
      "https://images.unsplash.com/photo-1502920917128-1aa500764ce7",
      "https://images.unsplash.com/photo-1512790182412-b19e6d62bc39",
      "https://images.unsplash.com/photo-1495707902641-75cac588d2e9"
    ]
  }
];


const seedData = async () => {
  try {
    await mongoose.connect(`${process.env.MONGODB_URI}/quleepProject`);

    await productModel.deleteMany();

    await productModel.insertMany(products);

    console.log("Products Inserted");

    process.exit();
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

seedData();