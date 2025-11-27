import { Product } from "@/types";

export const products: Product[] = [
  {
    id: "1",
    name: "Apple iPhone 15 (128GB) - Black",
    description: "DYNAMIC ISLAND COMES TO IPHONE 15 — Dynamic Island bubbles up alerts and Live Activities — so you don’t miss them while you’re doing something else. You can see who’s calling, check your flight status, and so much more.",
    price: 79900,
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500&h=500&fit=crop",
    category: "Electronics",
    stock: 45,
    rating: 4.8,
    reviewCount: 1250,
    specifications: {
      "Brand": "Apple",
      "Model": "iPhone 15",
      "Storage": "128GB",
      "Color": "Black",
      "Display": "6.1-inch Super Retina XDR",
      "Processor": "A16 Bionic chip"
    }
  },
  {
    id: "2",
    name: "Samsung Galaxy S24 Ultra",
    description: "Meet Galaxy S24 Ultra, the ultimate form of Galaxy Ultra with a new titanium exterior and a 6.8-inch flat display. It's an absolute marvel of design.",
    price: 129999,
    image: "https://images.samsung.com/is/image/samsung/p6pim/in/sm-s928bztqins/gallery/in-galaxy-s24-s928-sm-s928bztqins-539572367?$650_519_PNG$",
    category: "Electronics",
    stock: 20,
    rating: 4.9,
    reviewCount: 850,
    specifications: {
      "Brand": "Samsung",
      "Model": "Galaxy S24 Ultra",
      "Storage": "256GB",
      "Color": "Titanium Gray",
      "Display": "6.8-inch QHD+ AMOLED",
      "Camera": "200MP Main"
    }
  },
  {
    id: "3",
    name: "Sony WH-1000XM5 Wireless Headphones",
    description: "Industry-leading noise cancellation optimized to you. Magnificent Sound, engineered to perfection. Crystal clear hands-free calling.",
    price: 26990,
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&h=500&fit=crop",
    category: "Electronics",
    stock: 60,
    rating: 4.7,
    reviewCount: 2100,
    specifications: {
      "Brand": "Sony",
      "Model": "WH-1000XM5",
      "Type": "Over-Ear",
      "Battery Life": "30 Hours",
      "Noise Cancellation": "Yes, Active",
      "Color": "Black"
    }
  },
  {
    id: "4",
    name: "MacBook Air M2 (2023)",
    description: "Supercharged by the next-generation M2 chip, the redesigned MacBook Air combines incredible performance and up to 18 hours of battery life into its strikingly thin aluminum enclosure.",
    price: 114900,
    image: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=500&h=500&fit=crop",
    category: "Electronics",
    stock: 15,
    rating: 4.9,
    reviewCount: 540,
    specifications: {
      "Brand": "Apple",
      "Model": "MacBook Air M2",
      "Processor": "Apple M2",
      "RAM": "8GB",
      "Storage": "256GB SSD",
      "Screen Size": "13.6 inches"
    }
  },
  {
    id: "5",
    name: "Nike Air Jordan 1 Retro High",
    description: "Familiar but always fresh, the iconic Air Jordan 1 is remastered for today's sneakerhead culture. This Retro High OG version goes all in with full-grain leather, comfortable cushioning and classic design details.",
    price: 16995,
    image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=500&h=500&fit=crop",
    category: "Fashion",
    stock: 10,
    rating: 4.8,
    reviewCount: 3200,
    specifications: {
      "Brand": "Nike",
      "Model": "Air Jordan 1",
      "Type": "High Top Sneaker",
      "Material": "Leather",
      "Color": "Chicago Red/White",
      "Gender": "Unisex"
    }
  },
  {
    id: "6",
    name: "Adidas Ultraboost Light",
    description: "Experience epic energy with the new Ultraboost Light, our lightest Ultraboost ever. The magic lies in the Light BOOST midsole, a new generation of adidas BOOST.",
    price: 18999,
    image: "https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?w=500&h=500&fit=crop",
    category: "Fashion",
    stock: 25,
    rating: 4.6,
    reviewCount: 890,
    specifications: {
      "Brand": "Adidas",
      "Model": "Ultraboost Light",
      "Type": "Running Shoe",
      "Weight": "299g",
      "Midsole": "Light BOOST",
      "Color": "Core Black"
    }
  },
  {
    id: "7",
    name: "Dyson V15 Detect Vacuum",
    description: "Dyson's most powerful, intelligent cordless vacuum. Laser reveals microscopic dust. Automatically adapts suction power. Scientific proof of a deep clean.",
    price: 65900,
    image: "https://images.unsplash.com/photo-1558317374-a354d5f6d4da?w=500&h=500&fit=crop",
    category: "Home",
    stock: 12,
    rating: 4.9,
    reviewCount: 450,
    specifications: {
      "Brand": "Dyson",
      "Model": "V15 Detect",
      "Type": "Cordless Stick",
      "Run Time": "Up to 60 mins",
      "Bin Volume": "0.77 L",
      "Weight": "3.1 kg"
    }
  },
  {
    id: "8",
    name: "Sony PlayStation 5 Console",
    description: "Experience lightning fast loading with an ultra-high speed SSD, deeper immersion with support for haptic feedback, adaptive triggers, and 3D Audio, and an all-new generation of incredible PlayStation games.",
    price: 54990,
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=500&h=500&fit=crop",
    category: "Electronics",
    stock: 8,
    rating: 4.9,
    reviewCount: 5600,
    specifications: {
      "Brand": "Sony",
      "Model": "PlayStation 5",
      "Storage": "825GB SSD",
      "Resolution": "Up to 8K",
      "Frame Rate": "Up to 120fps",
      "Controller": "DualSense Wireless"
    }
  },
  {
    id: "9",
    name: "Kindle Paperwhite (16GB)",
    description: "Now with a 6.8” display and thinner borders, adjustable warm light, up to 10 weeks of battery life, and 20% faster page turns.",
    price: 14999,
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500&h=500&fit=crop",
    category: "Electronics",
    stock: 40,
    rating: 4.7,
    reviewCount: 3400,
    specifications: {
      "Brand": "Amazon",
      "Model": "Kindle Paperwhite 11th Gen",
      "Storage": "16GB",
      "Display": "6.8-inch glare-free",
      "Waterproof": "IPX8",
      "Battery Life": "Up to 10 weeks"
    }
  },
  {
    id: "10",
    name: "Logitech MX Master 3S",
    description: "Meet MX Master 3S – an iconic mouse remastered. Feel every moment of your workflow with even more precision, tactility, and performance, thanks to Quiet Clicks and an 8,000 DPI track-on-glass sensor.",
    price: 9995,
    image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500&h=500&fit=crop",
    category: "Electronics",
    stock: 55,
    rating: 4.8,
    reviewCount: 1100,
    specifications: {
      "Brand": "Logitech",
      "Model": "MX Master 3S",
      "DPI": "8000",
      "Connectivity": "Bluetooth & Logi Bolt",
      "Battery Life": "70 days",
      "Buttons": "7"
    }
  },
  {
    id: "11",
    name: "Levi's Men's 501 Original Fit Jeans",
    description: "The blueprint for every pair of jeans in existence — Levi's 501 Original. Since 1873, they've been a blank canvas for self-expression. Always original.",
    price: 3599,
    image: "https://images.unsplash.com/photo-1542272617-08f08630793c?w=500&h=500&fit=crop",
    category: "Fashion",
    stock: 100,
    rating: 4.5,
    reviewCount: 4200,
    specifications: {
      "Brand": "Levi's",
      "Model": "501 Original",
      "Fit": "Regular",
      "Material": "100% Cotton",
      "Wash": "Dark Stonewash",
      "Closure": "Button Fly"
    }
  },
  {
    id: "12",
    name: "Ray-Ban Aviator Classic",
    description: "Currently one of the most iconic sunglass models in the world, Ray-Ban Aviator Classic sunglasses were originally designed for U.S. Aviators in 1937.",
    price: 9590,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&h=500&fit=crop",
    category: "Fashion",
    stock: 35,
    rating: 4.7,
    reviewCount: 1800,
    specifications: {
      "Brand": "Ray-Ban",
      "Model": "RB3025 Aviator",
      "Frame Material": "Metal",
      "Lens Color": "Green Classic G-15",
      "Frame Color": "Gold",
      "Size": "Standard"
    }
  },
  {
    id: "13",
    name: "Fitbit Charge 6",
    description: "Give your fitness routine a boost with Charge 6, the only tracker with Google built-in. Charge 6 has all the essentials you need to stay on track like YouTube Music, Google Maps and Google Wallet.",
    price: 14999,
    image: "https://images.unsplash.com/photo-1576243345690-4e4b79b63288?w=500&h=500&fit=crop",
    category: "Electronics",
    stock: 45,
    rating: 4.4,
    reviewCount: 670,
    specifications: {
      "Brand": "Fitbit",
      "Model": "Charge 6",
      "Battery Life": "7 Days",
      "Water Resistance": "50m",
      "Sensors": "Heart Rate, GPS, SpO2",
      "Compatibility": "iOS & Android"
    }
  },
  {
    id: "14",
    name: "Nespresso Vertuo Pop Coffee Machine",
    description: "Bursting with color, Vertuo Pop adds a dash of style to your life. With four cup sizes, from Espressos to Mugs, simply choose your Nespresso pod, pop it in, and you're away.",
    price: 19990,
    image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500&h=500&fit=crop",
    category: "Home",
    stock: 20,
    rating: 4.6,
    reviewCount: 320,
    specifications: {
      "Brand": "Nespresso",
      "Model": "Vertuo Pop",
      "Type": "Pod Coffee Machine",
      "Heat Up Time": "30 Seconds",
      "Water Tank": "0.6 L",
      "Color": "Spicy Red"
    }
  },
  {
    id: "15",
    name: "GoPro HERO12 Black",
    description: "Incredible image quality, even better HyperSmooth video stabilization and a huge boost in battery life come together in the latest and greatest GoPro—HERO12 Black.",
    price: 39990,
    image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=500&h=500&fit=crop",
    category: "Electronics",
    stock: 30,
    rating: 4.7,
    reviewCount: 950,
    specifications: {
      "Brand": "GoPro",
      "Model": "HERO12 Black",
      "Video Resolution": "5.3K60",
      "Photo Resolution": "27MP",
      "Waterproof": "10m (33ft)",
      "Stabilization": "HyperSmooth 6.0"
    }
  },
  {
    id: "16",
    name: "Instant Pot Duo 7-in-1 Electric Pressure Cooker",
    description: "Easy to use, easy to clean, fast, versatile, and convenient, the Instant Pot Duo is the one that started it all. It replaces 7 kitchen appliances: pressure cooker, slow cooker, rice cooker, steamer, sauté pan, yogurt maker and warmer.",
    price: 8990,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&h=500&fit=crop",
    category: "Home",
    stock: 65,
    rating: 4.8,
    reviewCount: 8900,
    specifications: {
      "Brand": "Instant Pot",
      "Model": "Duo 7-in-1",
      "Capacity": "5.7 Liters",
      "Material": "Stainless Steel",
      "Power": "1000W",
      "Safety Features": "10+ Built-in"
    }
  },
  {
    id: "17",
    name: "Atomic Habits",
    description: "No matter your goals, Atomic Habits offers a proven framework for improving--every day. James Clear, one of the world's leading experts on habit formation, reveals practical strategies that will teach you exactly how to form good habits, break bad ones, and master the tiny behaviors that lead to remarkable results.",
    price: 550,
    image: "https://images.unsplash.com/photo-1592496431122-2349e0fbc666?w=500&h=500&fit=crop",
    category: "Books",
    stock: 150,
    rating: 4.9,
    reviewCount: 15000,
    specifications: {
      "Author": "James Clear",
      "Format": "Hardcover",
      "Pages": "320",
      "Publisher": "Penguin Random House",
      "Language": "English",
      "Genre": "Self-Help"
    }
  },
  {
    id: "18",
    name: "The Psychology of Money",
    description: "Timeless lessons on wealth, greed, and happiness. Morgan Housel shares 19 short stories exploring the strange ways people think about money and teaches you how to make better sense of one of life's most important topics.",
    price: 399,
    image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=500&h=500&fit=crop",
    category: "Books",
    stock: 120,
    rating: 4.8,
    reviewCount: 9800,
    specifications: {
      "Author": "Morgan Housel",
      "Format": "Paperback",
      "Pages": "252",
      "Publisher": "Jaico Publishing House",
      "Language": "English",
      "Genre": "Finance"
    }
  },
  {
    id: "19",
    name: "Samsung 55\" 4K Ultra HD Smart LED TV",
    description: "Crystal Processor 4K: Powerful 4K upscaling ensures you get up to 4K resolution for the content you love. You'll also experience more lifelike color expressions due to its sophisticated color mapping technology.",
    price: 45990,
    image: "https://images.unsplash.com/photo-1593784991095-a205069470b6?w=500&h=500&fit=crop",
    category: "Electronics",
    stock: 15,
    rating: 4.5,
    reviewCount: 1200,
    specifications: {
      "Brand": "Samsung",
      "Model": "Crystal 4K",
      "Screen Size": "55 Inches",
      "Resolution": "4K Ultra HD",
      "Refresh Rate": "60 Hz",
      "Smart TV OS": "Tizen"
    }
  },
  {
    id: "20",
    name: "Bose SoundLink Flex Bluetooth Speaker",
    description: "State-of-the-art design – SoundLink Flex outdoor speaker is packed with exclusive technologies and a custom-engineered transducer for deep, clear, and immersive audio at home or on the go.",
    price: 11900,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&h=500&fit=crop",
    category: "Electronics",
    stock: 40,
    rating: 4.8,
    reviewCount: 1500,
    specifications: {
      "Brand": "Bose",
      "Model": "SoundLink Flex",
      "Type": "Portable Speaker",
      "Waterproof": "IP67",
      "Battery Life": "12 Hours",
      "Color": "Stone Blue"
    }
  }
];
