const mongoose = require("mongoose");
const dotenv = require("dotenv");
const { Product } = require("./model/products");

dotenv.config(); // loads server/.env

const connectDB = async () => {
  try {
    const user = encodeURIComponent(process.env.DbUserName);
    const pass = encodeURIComponent(process.env.DbPassword);
    const dbName = process.env.DbName;

    console.log("Connecting with:");
    console.log("User:", process.env.DbUserName);
    console.log("DB:", dbName);

    const uri = `mongodb+srv://${user}:${pass}@cluster0.iuoigvn.mongodb.net/${dbName}?retryWrites=true&w=majority`;
    await mongoose.connect(uri);

    console.log("MongoDB Connected for Seeding");
  } catch (err) {
    console.error("MongoDB Connection Failed:", err.message);
    process.exit(1);
  }
};

const dummyProducts = [
  {
    name: "Handcrafted Peshawari Chappal",
    description:
      "Authentic leather sandals from Peshawar, renowned for their comfort and durability. Featuring a classic double-strap design and durable tire sole.",
    price: 3500,
    category: "Footwear",
    imageUrl:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=80",
    inStock: true,
  },
  {
    name: "Sindhi Ajrak Shawl Premium",
    description:
      "A symbol of Sindhi culture, this block-printed shawl features geometric patterns in deep red and indigo blue. Made from soft, breathable cotton.",
    price: 2200,
    category: "Clothing",
    imageUrl:
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=1000&q=80",
    inStock: true,
  },
  {
    name: "Multani Blue Pottery Vase",
    description:
      "Exquisite hand-painted ceramic vase featuring the signature blue and white floral motifs of Multan. Perfect for adding a touch of tradition to your home decor.",
    price: 4500,
    category: "Home Decor",
    imageUrl:
      "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=1000&q=80",
    inStock: true,
  },
  {
    name: "Truck Art Decorative Tray",
    description:
      "Vibrant serving tray inspired by Pakistan's famous truck art. Hand-painted with bright colors, floral patterns, and poetic verses.",
    price: 1800,
    category: "Home Decor",
    imageUrl:
      "https://images.unsplash.com/photo-1513519245088-0e12902e35a6?auto=format&fit=crop&w=1000&q=80",
    inStock: false,
  },
  {
    name: "Pure Pashmina Shawl",
    description:
      "Luxurious Cashmere wool shawl, hand-woven by artisans in Kashmir. Incredibly soft, warm, and lightweight. A timeless elegance.",
    price: 12000,
    category: "Clothing",
    imageUrl:
      "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=1000&q=80",
    inStock: true,
  },
  {
    name: "Brass Heritage Lamp",
    description:
      "Antique-style brass oil lamp with intricate engravings. Adds a warm, nostalgic glow to any room. handcrafted in Lahore.",
    price: 5500,
    category: "Home Decor",
    imageUrl:
      "https://images.unsplash.com/photo-1540932296774-3ed466885b19?auto=format&fit=crop&w=1000&q=80",
    inStock: true,
  },
];

const seedData = async () => {
  await connectDB();

  try {
    await Product.deleteMany({});
    console.log("Existing products removed.");

    const inserted = await Product.insertMany(dummyProducts);
    console.log(`Successfully added ${inserted.length} products.`);

    process.exit(0);
  } catch (error) {
    console.error("Error seeding data:", error.message);
    process.exit(1);
  }
};

seedData();
