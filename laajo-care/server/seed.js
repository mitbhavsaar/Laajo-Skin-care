import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Models
import Product from './models/Product.js';
import Inquiry from './models/Inquiry.js';
import Order from './models/Order.js';
import Admin from './models/Admin.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/laajo_care';

// Copy assets function
function copyStaticAssets() {
  const srcDir = path.join(__dirname, '../src/assets');
  const destDir = path.join(__dirname, 'public/uploads');

  if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
  }

  const assets = ['soap.png', 'shampoo.png', 'ddcream.png', 'facepack.png'];
  
  assets.forEach(asset => {
    const srcPath = path.join(srcDir, asset);
    const destPath = path.join(destDir, asset);

    if (fs.existsSync(srcPath)) {
      fs.copyFileSync(srcPath, destPath);
      console.log(`Copied asset: ${asset} to uploads folder.`);
    } else {
      console.warn(`Asset not found at: ${srcPath}`);
    }
  });
}

const DEFAULT_PRODUCTS = [
  {
    name: 'Laajo ACE+ Soap (Anti-Aging & Whitening)',
    category: 'ACE+',
    price: 99,
    originalPrice: 120,
    rating: 4.9,
    reviewsCount: 2,
    stock: 85,
    images: ['/uploads/soap.png'],
    description: 'Premium anti-aging and skin whitening soap enriched with Vitamin A, C, E and pure Aloe Vera extract for soft, glowing, and youthful skin.',
    benefits: [
      'Enriched with Vitamin A, C, and E synergy for advanced cellular repair',
      'Pure Aloe Vera base for deep, non-greasy skin hydration',
      'Reduces appearance of fine lines, wrinkles, and dark aging spots',
      'Cleanses gently while maintaining natural skin pH balance'
    ],
    ingredients: 'Sodium Palmate, Sodium Palm Kernelate, Aloe Barbadensis Leaf Juice, Tocopheryl Acetate (Vitamin E), Retinyl Palmitate (Vitamin A), Ascorbic Acid (Vitamin C), Glycerin, Titanium Dioxide.',
    usage: 'Lather soap with water, gently apply to face and body, massage for 30-60 seconds, and rinse off thoroughly.',
    reviews: [
      { user: 'Irfan Pathan', rating: 5, comment: 'Best skin soap ever. Completely cleared my tanning and keeps skin fresh.', date: '2026-05-12' },
      { user: 'Pooja Reddy', rating: 4, comment: 'Very gentle on sensitive skin. Smells amazing.', date: '2026-05-18' }
    ]
  },
  {
    name: 'Laajo ACE DD Cream (Daily Defense)',
    category: 'ACE+',
    price: 299,
    originalPrice: 399,
    rating: 4.8,
    reviewsCount: 1,
    stock: 45,
    images: ['/uploads/ddcream.png'],
    description: 'Daily Defense (DD) cream offering double action skin lightening and anti-aging protection. Evens out skin tone, guards against UV rays, and hydrates skin layers.',
    benefits: [
      'Broad spectrum SPF 50+ PA++++ protection against UVA/UVB rays',
      'Instant glow, blemish concealment, and skin tone evening',
      'Enriched with Vitamin C, Ceramides, and Hyaluronic Acid',
      'Lightweight, non-comedogenic formula suitable for all skin types'
    ],
    ingredients: 'Aqua, Cyclopentasiloxane, Titanium Dioxide, Ethylhexyl Methoxycinnamate, Niacinamide, Glycerin, Arbutin, Vitamin E Acetate, Aloe Vera Extract, Ceramides.',
    usage: 'Apply small dots all over clean face and neck. Blend gently in an upward circular motion until fully absorbed.',
    reviews: [
      { user: 'Neha Gupta', rating: 5, comment: 'Perfect daily wear cream. Offers good sun protection and a subtle makeup look.', date: '2026-05-20' }
    ]
  },
  {
    name: 'Laajo Princy Hair Protectant Shampoo',
    category: 'Hair Care',
    price: 189,
    originalPrice: 249,
    rating: 4.7,
    reviewsCount: 1,
    stock: 3,
    images: ['/uploads/shampoo.png'],
    description: 'Premium conditioning shampoo formulated for hair fall control, anti-dandruff protection, and damage repair. Enriched with lovely floral fragrances.',
    benefits: [
      'Provides excellent conditioning and volume restoration for thin hair',
      'Specially designed to protect straight, colored, and chemically treated hair',
      'Reduces hair falling due to breakage by strengthening root cuticles',
      'Repairs split ends and dry damage with Argan Oil & Keratin infusion'
    ],
    ingredients: 'Water, Sodium Laureth Sulfate, Dimethiconol, Tea-Dodecylbenzenesulfonate, Cocamidopropyl Betaine, Zinc Pyrithione, Argan Oil, Hydrolyzed Keratin, Climbazole, Perfume.',
    usage: 'Apply to wet hair, gently massage into scalp and hair length, lather well, and rinse thoroughly. Suitable for daily use.',
    reviews: [
      { user: 'Amit Verma', rating: 5, comment: 'Reduced my hair fall within a week. Keeps hair smooth and manageable.', date: '2026-05-15' }
    ]
  },
  {
    name: 'Laajo Face Pack Powder (Ayurvedic)',
    category: 'Skin Care',
    price: 149,
    originalPrice: 199,
    rating: 4.6,
    reviewsCount: 1,
    stock: 92,
    images: ['/uploads/facepack.png'],
    description: '100% Natural Ayurvedic proprietary medicine face pack powder for everlasting beauty. Free from added chemicals and artificial preservatives.',
    benefits: [
      'Deeply cleanses pores, removes blackheads, and absorbs excess sebum',
      'Natural clay bases (Multani Mitti) mixed with therapeutic herbs',
      'GMP Certified formulation for highest quality standards',
      'Nourishes skin layers to restore natural youthful radiance'
    ],
    ingredients: 'Multani Mitti (Fullers Earth), Sandalwood Powder, Rose Petal Powder, Orange Peel Extract, Neem Leaf Extract, Turmeric.',
    usage: 'Mix 1-2 teaspoons of powder with rose water or normal water to form a smooth paste. Apply evenly to face and neck, leave to dry for 15 minutes, and rinse with cold water.',
    reviews: [
      { user: 'Divya Rao', rating: 5, comment: 'Completely natural, doesn\'t dry out the skin. Gives a fresh glow immediately.', date: '2026-05-10' }
    ]
  }
];

const DEFAULT_INQUIRIES = [
  {
    fullName: 'Rajesh Singhal',
    companyName: 'Singhal Wholesale Distributors',
    mobile: '9876543210',
    email: 'contact@singhaldistributors.com',
    city: 'Mumbai',
    state: 'Maharashtra',
    productRequirement: 'Laajo ACE+ Soap & Princy Shampoo',
    quantity: 2500,
    status: 'New',
    date: '2026-06-02'
  },
  {
    fullName: 'Suresh Kumar',
    companyName: 'Apex Pharma & Wellness Ltd',
    mobile: '9123456789',
    email: 'suresh@apexpharma.in',
    city: 'Ahmedabad',
    state: 'Gujarat',
    productRequirement: 'Laajo ACE DD Cream (Daily Defense)',
    quantity: 5000,
    status: 'In Discussion',
    date: '2026-06-04'
  },
  {
    fullName: 'Nisha Hegde',
    companyName: 'HealthSphere Stores',
    mobile: '8887776665',
    email: 'info@healthsphere.co.in',
    city: 'Bangalore',
    state: 'Karnataka',
    productRequirement: 'Laajo Face Pack Powder (Ayurvedic)',
    quantity: 1000,
    status: 'Approved',
    date: '2026-05-28'
  }
];

const DEFAULT_ORDERS = [
  {
    id: 'LJO-8201',
    customer: {
      name: 'Aditya Sen',
      email: 'aditya.sen@gmail.com',
      mobile: '9988776655',
      address: 'Fl-402, Sunset Heights, Linking Rd',
      city: 'Mumbai',
      state: 'Maharashtra',
      zip: '400052'
    },
    items: [
      { productId: 'PLACEHOLDER_ID_1', name: 'Laajo ACE DD Cream (Daily Defense)', price: 299, quantity: 2 },
      { productId: 'PLACEHOLDER_ID_2', name: 'Laajo ACE+ Soap (Anti-Aging & Whitening)', price: 99, quantity: 4 }
    ],
    summary: {
      subtotal: 994,
      discount: 99.4,
      delivery: 0,
      total: 894.6
    },
    paymentMethod: 'Online',
    paymentGateway: 'Razorpay',
    paymentStatus: 'Paid',
    orderStatus: 'Processing',
    date: '2026-06-03'
  },
  {
    id: 'LJO-8202',
    customer: {
      name: 'Pooja Reddy',
      email: 'pooja.r@outlook.com',
      mobile: '9566221100',
      address: 'No 45, 2nd Main, Indiranagar',
      city: 'Bangalore',
      state: 'Karnataka',
      zip: '560038'
    },
    items: [
      { productId: 'PLACEHOLDER_ID_3', name: 'Laajo Princy Hair Protectant Shampoo', price: 189, quantity: 1 }
    ],
    summary: {
      subtotal: 189,
      discount: 0,
      delivery: 50,
      total: 239
    },
    paymentMethod: 'COD',
    paymentGateway: 'Cash on Delivery',
    paymentStatus: 'Pending',
    orderStatus: 'Pending',
    date: '2026-06-05'
  }
];

async function seed() {
  try {
    console.log('Connecting to database...');
    await mongoose.connect(MONGODB_URI);
    console.log('Database connected. Clearing collections...');

    // Clear old data
    await Product.deleteMany({});
    await Inquiry.deleteMany({});
    await Order.deleteMany({});
    await Admin.deleteMany({});

    console.log('Copying static product images...');
    copyStaticAssets();

    // Seed Admin
    console.log('Seeding default administrator account...');
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('admin123', salt);
    
    const adminUser = new Admin({
      username: 'admin@laajo.com',
      password: hashedPassword
    });
    await adminUser.save();
    console.log('Admin user created successfully (username: "admin@laajo.com", password: "admin123").');

    // Seed Products
    console.log('Seeding products...');
    const createdProducts = await Product.insertMany(DEFAULT_PRODUCTS);
    console.log(`Seeded ${createdProducts.length} products.`);

    // Seed Inquiries
    console.log('Seeding bulk wholesale inquiries...');
    const createdInquiries = await Inquiry.insertMany(DEFAULT_INQUIRIES);
    console.log(`Seeded ${createdInquiries.length} inquiries.`);

    // Map Product IDs to mock orders
    const soap = createdProducts.find(p => p.name.includes('Soap'));
    const ddCream = createdProducts.find(p => p.name.includes('DD Cream'));
    const shampoo = createdProducts.find(p => p.name.includes('Shampoo'));

    DEFAULT_ORDERS[0].items[0].productId = ddCream._id.toString();
    DEFAULT_ORDERS[0].items[1].productId = soap._id.toString();
    DEFAULT_ORDERS[1].items[0].productId = shampoo._id.toString();

    // Seed Orders
    console.log('Seeding customer orders...');
    const createdOrders = await Order.insertMany(DEFAULT_ORDERS);
    console.log(`Seeded ${createdOrders.length} orders.`);

    console.log('Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error during database seeding: ', error);
    process.exit(1);
  }
}

seed();
