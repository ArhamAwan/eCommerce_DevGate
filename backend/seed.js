require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/Product");
const Category = require("./models/Category");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ MongoDB Connected");
  } catch (error) {
    console.error("❌ MongoDB Connection Error:", error.message);
    process.exit(1);
  }
};

const categories = [
  { name: "Gaming Laptops" },
  { name: "Business Laptops" },
  { name: "Ultrabooks" },
  { name: "Workstations" },
  { name: "Student Laptops" },
  { name: "2-in-1 Convertibles" },
];

const products = [
  // Gaming Laptops
  {
    name: "Gaming Pro X1",
    brand: "TechBrand",
    description:
      "High-performance gaming laptop with RTX 4070, 16GB RAM, and 1TB SSD. Perfect for gaming and content creation.",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800",
    images: [
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800",
    ],
    price: 1299.99,
    stock: 15,
    rating: 4.5,
    numReviews: 23,
    tags: ["gaming", "rtx", "high-performance"],
    isActive: true,
    isFeatured: true,
  },
  {
    name: "Razer Blade 15 Advanced",
    brand: "Razer",
    description:
      "Premium gaming laptop with RTX 4080, 32GB DDR5 RAM, 1TB NVMe SSD, and 240Hz QHD display. Ultimate gaming experience.",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800",
    images: [
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800",
    ],
    price: 2499.99,
    stock: 6,
    rating: 4.8,
    numReviews: 42,
    tags: ["gaming", "premium", "rtx-4080", "high-refresh"],
    isActive: true,
    isFeatured: true,
  },
  {
    name: "ASUS ROG Strix G16",
    brand: "ASUS",
    description:
      "Powerful gaming laptop featuring Intel i9 processor, RTX 4060, 16GB RAM, and 165Hz display. Great value for gamers.",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800",
    images: [
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800",
    ],
    price: 1399.99,
    stock: 12,
    rating: 4.6,
    numReviews: 38,
    tags: ["gaming", "rog", "intel-i9", "value"],
    isActive: true,
    isFeatured: false,
  },
  {
    name: "MSI Katana 15",
    brand: "MSI",
    description:
      "Budget-friendly gaming laptop with RTX 4050, 16GB RAM, 512GB SSD. Perfect entry-level gaming machine.",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800",
    images: [
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800",
    ],
    price: 899.99,
    stock: 18,
    rating: 4.2,
    numReviews: 56,
    tags: ["gaming", "budget", "entry-level", "rtx-4050"],
    isActive: true,
    isFeatured: false,
  },
  {
    name: "Alienware m18",
    brand: "Dell",
    description:
      "Massive 18-inch gaming laptop with RTX 4090, 64GB RAM, 2TB SSD. Desktop replacement for serious gamers.",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800",
    images: [
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800",
    ],
    price: 3499.99,
    stock: 3,
    rating: 4.9,
    numReviews: 15,
    tags: ["gaming", "flagship", "rtx-4090", "desktop-replacement"],
    isActive: true,
    isFeatured: true,
  },

  // Business Laptops
  {
    name: "Business Elite 15",
    brand: "TechBrand",
    description:
      "Professional business laptop with Intel i7, 32GB RAM, and premium build quality. Ideal for professionals.",
    image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800",
    images: [
      "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800",
    ],
    price: 1599.99,
    stock: 8,
    rating: 4.7,
    numReviews: 18,
    tags: ["business", "professional", "premium"],
    isActive: true,
    isFeatured: true,
  },
  {
    name: "ThinkPad X1 Carbon Gen 11",
    brand: "Lenovo",
    description:
      "Ultra-lightweight business laptop with Intel i7, 16GB RAM, 1TB SSD. Legendary ThinkPad durability and keyboard.",
    image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800",
    images: [
      "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800",
    ],
    price: 1799.99,
    stock: 10,
    rating: 4.8,
    numReviews: 67,
    tags: ["business", "thinkpad", "durable", "premium"],
    isActive: true,
    isFeatured: true,
  },
  {
    name: "HP EliteBook 850 G10",
    brand: "HP",
    description:
      "Enterprise-grade business laptop with AMD Ryzen 7, 16GB RAM, and comprehensive security features.",
    image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800",
    images: [
      "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800",
    ],
    price: 1299.99,
    stock: 14,
    rating: 4.5,
    numReviews: 29,
    tags: ["business", "enterprise", "security", "amd"],
    isActive: true,
    isFeatured: false,
  },
  {
    name: "Dell Latitude 5540",
    brand: "Dell",
    description:
      "Reliable business laptop with Intel i5, 8GB RAM, 256GB SSD. Perfect for office work and productivity.",
    image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800",
    images: [
      "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800",
    ],
    price: 899.99,
    stock: 22,
    rating: 4.3,
    numReviews: 41,
    tags: ["business", "office", "productivity", "reliable"],
    isActive: true,
    isFeatured: false,
  },

  // Ultrabooks
  {
    name: "Ultra Slim Pro",
    brand: "TechBrand",
    description:
      "Ultra-thin and lightweight laptop with 14-inch display, perfect for on-the-go professionals.",
    image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800",
    images: ["https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800"],
    price: 999.99,
    stock: 12,
    rating: 4.3,
    numReviews: 31,
    tags: ["ultrabook", "portable", "lightweight"],
    isActive: true,
    isFeatured: false,
  },
  {
    name: "MacBook Pro 14-inch M3",
    brand: "Apple",
    description:
      "Powerful ultrabook with Apple M3 chip, 18GB unified memory, 512GB SSD. Stunning Retina display and all-day battery.",
    image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800",
    images: ["https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800"],
    price: 1999.99,
    stock: 9,
    rating: 4.9,
    numReviews: 128,
    tags: ["ultrabook", "apple", "m3", "premium", "retina"],
    isActive: true,
    isFeatured: true,
  },
  {
    name: "MacBook Air 15-inch M2",
    brand: "Apple",
    description:
      "Thin and light ultrabook with M2 chip, 16GB RAM, 512GB SSD. Largest MacBook Air ever with incredible performance.",
    image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800",
    images: ["https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800"],
    price: 1499.99,
    stock: 11,
    rating: 4.8,
    numReviews: 94,
    tags: ["ultrabook", "apple", "m2", "lightweight", "15-inch"],
    isActive: true,
    isFeatured: true,
  },
  {
    name: "ASUS ZenBook 14 OLED",
    brand: "ASUS",
    description:
      "Beautiful ultrabook with AMD Ryzen 7, 16GB RAM, stunning OLED display. Perfect balance of performance and portability.",
    image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800",
    images: ["https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800"],
    price: 1199.99,
    stock: 13,
    rating: 4.6,
    numReviews: 52,
    tags: ["ultrabook", "oled", "amd", "portable"],
    isActive: true,
    isFeatured: false,
  },
  {
    name: "LG Gram 17",
    brand: "LG",
    description:
      "Incredibly light 17-inch ultrabook weighing just 1.35kg. Intel i7, 16GB RAM, perfect for those who want a big screen on the go.",
    image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800",
    images: ["https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800"],
    price: 1399.99,
    stock: 7,
    rating: 4.5,
    numReviews: 38,
    tags: ["ultrabook", "17-inch", "lightweight", "large-screen"],
    isActive: true,
    isFeatured: false,
  },

  // Workstations
  {
    name: "Workstation Power",
    brand: "TechBrand",
    description:
      "Powerful workstation laptop for video editing, 3D rendering, and heavy computational tasks.",
    image: "https://images.unsplash.com/photo-1587831990715-fe5a9db37021?w=800",
    images: [
      "https://images.unsplash.com/photo-1587831990715-fe5a9db37021?w=800",
    ],
    price: 2499.99,
    stock: 5,
    rating: 4.8,
    numReviews: 12,
    tags: ["workstation", "professional", "powerful"],
    isActive: true,
    isFeatured: true,
  },
  {
    name: "HP ZBook Studio G10",
    brand: "HP",
    description:
      "Mobile workstation with Intel i9, RTX A4000, 32GB ECC RAM, 1TB SSD. Certified for professional applications.",
    image: "https://images.unsplash.com/photo-1587831990715-fe5a9db37021?w=800",
    images: [
      "https://images.unsplash.com/photo-1587831990715-fe5a9db37021?w=800",
    ],
    price: 2799.99,
    stock: 4,
    rating: 4.7,
    numReviews: 21,
    tags: ["workstation", "professional", "certified", "ecc-memory"],
    isActive: true,
    isFeatured: true,
  },
  {
    name: "Dell Precision 7780",
    brand: "Dell",
    description:
      "High-performance workstation with Intel Xeon, NVIDIA RTX A5000, 64GB RAM, 2TB SSD. Built for demanding workloads.",
    image: "https://images.unsplash.com/photo-1587831990715-fe5a9db37021?w=800",
    images: [
      "https://images.unsplash.com/photo-1587831990715-fe5a9db37021?w=800",
    ],
    price: 3999.99,
    stock: 2,
    rating: 4.9,
    numReviews: 8,
    tags: ["workstation", "xeon", "professional", "high-end"],
    isActive: true,
    isFeatured: true,
  },

  // Student Laptops
  {
    name: "Budget Friendly Laptop",
    brand: "TechBrand",
    description:
      "Affordable laptop with solid performance for everyday tasks, studying, and light work.",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800",
    images: [
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800",
    ],
    price: 599.99,
    stock: 20,
    rating: 4.0,
    numReviews: 45,
    tags: ["budget", "affordable", "student"],
    isActive: true,
    isFeatured: false,
  },
  {
    name: "Acer Aspire 5",
    brand: "Acer",
    description:
      "Great value student laptop with AMD Ryzen 5, 8GB RAM, 256GB SSD. Perfect for schoolwork and entertainment.",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800",
    images: [
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800",
    ],
    price: 549.99,
    stock: 25,
    rating: 4.1,
    numReviews: 73,
    tags: ["student", "budget", "value", "acer"],
    isActive: true,
    isFeatured: false,
  },
  {
    name: "Lenovo IdeaPad 3",
    brand: "Lenovo",
    description:
      "Reliable student laptop with Intel i3, 8GB RAM, 128GB SSD. Great for note-taking and web browsing.",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800",
    images: [
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800",
    ],
    price: 449.99,
    stock: 30,
    rating: 3.9,
    numReviews: 89,
    tags: ["student", "budget", "basic", "ideapad"],
    isActive: true,
    isFeatured: false,
  },
  {
    name: "HP Pavilion 15",
    brand: "HP",
    description:
      "Versatile student laptop with Intel i5, 12GB RAM, 512GB SSD. Handles multitasking and light gaming.",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800",
    images: [
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800",
    ],
    price: 699.99,
    stock: 16,
    rating: 4.2,
    numReviews: 61,
    tags: ["student", "versatile", "multitasking", "hp"],
    isActive: true,
    isFeatured: false,
  },
  {
    name: "Dell Inspiron 15",
    brand: "Dell",
    description:
      "Popular student choice with AMD Ryzen 5, 16GB RAM, 512GB SSD. Great performance for the price.",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800",
    images: [
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800",
    ],
    price: 649.99,
    stock: 19,
    rating: 4.3,
    numReviews: 67,
    tags: ["student", "popular", "amd", "dell"],
    isActive: true,
    isFeatured: false,
  },

  // 2-in-1 Convertibles
  {
    name: "Surface Pro 9",
    brand: "Microsoft",
    description:
      "Versatile 2-in-1 tablet-laptop hybrid with Intel i7, 16GB RAM, 256GB SSD. Detachable keyboard and Surface Pen included.",
    image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800",
    images: ["https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800"],
    price: 1299.99,
    stock: 10,
    rating: 4.6,
    numReviews: 48,
    tags: ["2-in-1", "tablet", "convertible", "surface"],
    isActive: true,
    isFeatured: true,
  },
  {
    name: "Lenovo Yoga 9i",
    brand: "Lenovo",
    description:
      "Premium 2-in-1 convertible with Intel i7, 16GB RAM, 1TB SSD, OLED touchscreen. 360-degree hinge design.",
    image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800",
    images: ["https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800"],
    price: 1599.99,
    stock: 8,
    rating: 4.7,
    numReviews: 35,
    tags: ["2-in-1", "yoga", "oled", "premium"],
    isActive: true,
    isFeatured: true,
  },
  {
    name: "HP Spectre x360",
    brand: "HP",
    description:
      "Elegant 2-in-1 convertible with Intel i7, 16GB RAM, 512GB SSD. Beautiful design with excellent build quality.",
    image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800",
    images: ["https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800"],
    price: 1399.99,
    stock: 9,
    rating: 4.5,
    numReviews: 42,
    tags: ["2-in-1", "spectre", "elegant", "premium"],
    isActive: true,
    isFeatured: false,
  },
  {
    name: "ASUS VivoBook Flip 14",
    brand: "ASUS",
    description:
      "Affordable 2-in-1 convertible with AMD Ryzen 5, 8GB RAM, 256GB SSD. Great for students and casual users.",
    image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800",
    images: ["https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800"],
    price: 599.99,
    stock: 17,
    rating: 4.1,
    numReviews: 58,
    tags: ["2-in-1", "budget", "convertible", "student"],
    isActive: true,
    isFeatured: false,
  },
];

const seed = async () => {
  try {
    await connectDB();

    // Clear existing data
    await Category.deleteMany({});
    await Product.deleteMany({});
    console.log("🗑️  Cleared existing data");

    // Create categories
    const createdCategories = await Category.insertMany(categories);
    console.log(`✅ Created ${createdCategories.length} categories`);

    // Assign categories to products
    const gamingCategory = createdCategories.find(
      (c) => c.name === "Gaming Laptops"
    );
    const businessCategory = createdCategories.find(
      (c) => c.name === "Business Laptops"
    );
    const ultrabookCategory = createdCategories.find(
      (c) => c.name === "Ultrabooks"
    );
    const workstationCategory = createdCategories.find(
      (c) => c.name === "Workstations"
    );
    const studentCategory = createdCategories.find(
      (c) => c.name === "Student Laptops"
    );
    const convertibleCategory = createdCategories.find(
      (c) => c.name === "2-in-1 Convertibles"
    );

    // Gaming Laptops (0-4)
    products[0].category = gamingCategory._id; // Gaming Pro X1
    products[1].category = gamingCategory._id; // Razer Blade 15
    products[2].category = gamingCategory._id; // ASUS ROG Strix G16
    products[3].category = gamingCategory._id; // MSI Katana 15
    products[4].category = gamingCategory._id; // Alienware m18

    // Business Laptops (5-8)
    products[5].category = businessCategory._id; // Business Elite 15
    products[6].category = businessCategory._id; // ThinkPad X1 Carbon
    products[7].category = businessCategory._id; // HP EliteBook 850
    products[8].category = businessCategory._id; // Dell Latitude 5540

    // Ultrabooks (9-13)
    products[9].category = ultrabookCategory._id; // Ultra Slim Pro
    products[10].category = ultrabookCategory._id; // MacBook Pro 14
    products[11].category = ultrabookCategory._id; // MacBook Air 15
    products[12].category = ultrabookCategory._id; // ASUS ZenBook 14
    products[13].category = ultrabookCategory._id; // LG Gram 17

    // Workstations (14-16)
    products[14].category = workstationCategory._id; // Workstation Power
    products[15].category = workstationCategory._id; // HP ZBook Studio
    products[16].category = workstationCategory._id; // Dell Precision 7780

    // Student Laptops (17-21)
    products[17].category = studentCategory._id; // Budget Friendly
    products[18].category = studentCategory._id; // Acer Aspire 5
    products[19].category = studentCategory._id; // Lenovo IdeaPad 3
    products[20].category = studentCategory._id; // HP Pavilion 15
    products[21].category = studentCategory._id; // Dell Inspiron 15

    // 2-in-1 Convertibles (22-25)
    products[22].category = convertibleCategory._id; // Surface Pro 9
    products[23].category = convertibleCategory._id; // Lenovo Yoga 9i
    products[24].category = convertibleCategory._id; // HP Spectre x360
    products[25].category = convertibleCategory._id; // ASUS VivoBook Flip 14

    // Create products
    const createdProducts = await Product.insertMany(products);
    console.log(`✅ Created ${createdProducts.length} products`);

    console.log("\n🎉 Seeding completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding error:", error);
    process.exit(1);
  }
};

seed();
