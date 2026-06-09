import React, { createContext, useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import soapImg from '../assets/soap.png';
import shampooImg from '../assets/shampoo.png';
import ddcreamImg from '../assets/ddcream.png';
import facepackImg from '../assets/facepack.png';

export const StoreContext = createContext();

const DEFAULT_PRODUCTS = [
  {
    id: 'prod-1',
    name: 'Laajo ACE+ Soap (Anti-Aging & Whitening)',
    category: 'ACE+',
    price: 99,
    originalPrice: 120,
    rating: 4.9,
    reviewsCount: 142,
    stock: 85,
    images: [soapImg],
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
      { id: 1, user: 'Irfan Pathan', rating: 5, comment: 'Best skin soap ever. Completely cleared my tanning and keeps skin fresh.', date: '2026-05-12' },
      { id: 2, user: 'Pooja Reddy', rating: 4, comment: 'Very gentle on sensitive skin. Smells amazing.', date: '2026-05-18' }
    ]
  },
  {
    id: 'prod-2',
    name: 'Laajo ACE DD Cream (Daily Defense)',
    category: 'ACE+',
    price: 299,
    originalPrice: 399,
    rating: 4.8,
    reviewsCount: 196,
    stock: 45,
    images: [ddcreamImg],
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
      { id: 1, user: 'Neha Gupta', rating: 5, comment: 'Perfect daily wear cream. Offers good sun protection and a subtle makeup look.', date: '2026-05-20' }
    ]
  },
  {
    id: 'prod-3',
    name: 'Laajo Princy Hair Protectant Shampoo',
    category: 'Hair Care',
    price: 189,
    originalPrice: 249,
    rating: 4.7,
    reviewsCount: 88,
    stock: 3, // Trigger low stock warning
    images: [shampooImg],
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
      { id: 1, user: 'Amit Verma', rating: 5, comment: 'Reduced my hair fall within a week. Keeps hair smooth and manageable.', date: '2026-05-15' }
    ]
  },
  {
    id: 'prod-4',
    name: 'Laajo Face Pack Powder (Ayurvedic)',
    category: 'Skin Care',
    price: 149,
    originalPrice: 199,
    rating: 4.6,
    reviewsCount: 114,
    stock: 92,
    images: [facepackImg],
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
      { id: 1, user: 'Divya Rao', rating: 5, comment: 'Completely natural, doesn\'t dry out the skin. Gives a fresh glow immediately.', date: '2026-05-10' }
    ]
  }
];

const DEFAULT_INQUIRIES = [
  {
    id: 'inq-101',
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
    id: 'inq-102',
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
    id: 'inq-103',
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
      { productId: 'prod-2', name: 'Laajo ACE DD Cream (Daily Defense)', price: 299, quantity: 2 },
      { productId: 'prod-1', name: 'Laajo ACE+ Soap (Anti-Aging & Whitening)', price: 99, quantity: 4 }
    ],
    summary: {
      subtotal: 994,
      discount: 99.4, // 10% coupon LAAJO10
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
      { productId: 'prod-3', name: 'Laajo Princy Hair Protectant Shampoo', price: 189, quantity: 1 }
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
  },
  {
    id: 'LJO-8203',
    customer: {
      name: 'Rohan Gupta',
      email: 'rohan.g@yahoo.com',
      mobile: '9811002233',
      address: 'C-12, Green Park Extension',
      city: 'New Delhi',
      state: 'Delhi',
      zip: '110016'
    },
    items: [
      { productId: 'prod-1', name: 'Laajo ACE+ Soap (Anti-Aging & Whitening)', price: 99, quantity: 10 }
    ],
    summary: {
      subtotal: 990,
      discount: 148.5, // 15% coupon WELCOME15
      delivery: 0,
      total: 841.5
    },
    paymentMethod: 'Online',
    paymentGateway: 'UPI (GPay)',
    paymentStatus: 'Paid',
    orderStatus: 'Shipped',
    date: '2026-06-01'
  },
  {
    id: 'LJO-8204',
    customer: {
      name: 'Karan Johar',
      email: 'karan@dharma.com',
      mobile: '9786453120',
      address: 'Bunglow 4, Bandra West',
      city: 'Mumbai',
      state: 'Maharashtra',
      zip: '400050'
    },
    items: [
      { productId: 'prod-4', name: 'Laajo Face Pack Powder (Ayurvedic)', price: 149, quantity: 3 }
    ],
    summary: {
      subtotal: 447,
      discount: 0,
      delivery: 50,
      total: 497
    },
    paymentMethod: 'COD',
    paymentGateway: 'Cash on Delivery',
    paymentStatus: 'Paid',
    orderStatus: 'Delivered',
    date: '2026-05-25'
  }
];

const DEFAULT_BLOGS = [
  {
    id: 'blog-1',
    title: 'The Ultimate Skin Care Routine: How Vitamin A, C, E and Aloe Vera Work Together',
    excerpt: 'Healthy skin is a science. Discover how combining vitamins A, C, E with Aloe Vera cleanses, whitens, and repairs your skin naturally.',
    image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&q=80&w=600',
    category: 'Skin Care',
    readTime: '4 min read',
    date: '2026-05-10',
    content: `When it comes to skin longevity, vitamins A, C, and E are the primary building blocks. 

Vitamin A (Retinol) supports cellular renewal, reducing fine wrinkles. Vitamin C is a powerful lightening agent that targets hyperpigmentation. Vitamin E acts as a barrier protectant, sealing in moisture and neutralizing oxidation. 

Here are the key takeaways for your wellness routine:
1. Hydration is primary: Pure Aloe Vera provides deep hydration and acts as a soothing base.
2. Cleanse regularly: Gentle cleansing bars ensure you clear pollutants without stripping natural skin oils.
3. Sun Protection: Always follow up with a broad-spectrum Daily Defense cream.`
  },
  {
    id: 'blog-2',
    title: 'Hair Protection 101: Understanding Dandruff and Breakage Control',
    excerpt: 'Dandruff and split ends are signs of cuticle damage. Learn how mild conditioning surfactants protect colored or treated hair.',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=600',
    category: 'Hair Care',
    readTime: '6 min read',
    date: '2026-05-18',
    content: `Hair is composed primarily of keratin. External environmental factors, pollution, and chemical treatments strip the hair shaft of protective natural lipids.

Using a protectant conditioning shampoo containing active anti-dandruff agents (such as Zinc Pyrithione) controls scalp flakes while locking in root moisture.

This synergy ensures:
- Safe cleaning of color-treated or straight hair.
- Prevention of split ends.
- Thick, lustrous, dandruff-free hair.`
  },
  {
    id: 'blog-3',
    title: 'Ayurvedic Skin Health: The Power of Herbal Face Pack Powders',
    excerpt: 'Ayurveda uses botanical powders like Sandalwood, Neem, and Turmeric. Clinical guidelines show clay masks cleanse pores deep down.',
    image: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&q=80&w=600',
    category: 'Skin Care',
    readTime: '5 min read',
    date: '2026-05-26',
    content: `Ayurvedic skincare has always championed pure powdered blends. 

Multani Mitti absorbs excess oils, Sandalwood cools inflamed skin, and Turmeric acts as a natural antibacterial shields. This combination keeps skin clear, radiant, and free of blemishes.

Standard practices include:
- Mixing powder with rose water or cold water for best cooling effect.
- Using 1-2 times weekly for sustained radiance.`
  }
];

export const StoreProvider = ({ children }) => {
  const API_URL = import.meta.env.VITE_API_URL 
    ? `${import.meta.env.VITE_API_URL}/api` 
    : (import.meta.env.MODE === 'production' ? '/api' : 'http://localhost:5000/api');

  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [blogs] = useState(DEFAULT_BLOGS);
  const [notifications, setNotifications] = useState([]);
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('laajo_cart_v4');
    return saved ? JSON.parse(saved) : [];
  });

  // Customer Auth States
  const [customerToken, setCustomerToken] = useState(() => {
    return localStorage.getItem('laajo_customer_token') || '';
  });
  const [currentCustomer, setCurrentCustomer] = useState(() => {
    const saved = localStorage.getItem('laajo_customer_profile');
    return saved ? JSON.parse(saved) : null;
  });
  const [customerOrders, setCustomerOrders] = useState([]);

  // Admin Auth State
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(() => {
    return localStorage.getItem('laajo_admin_auth') === 'true';
  });

  // Coupons registry
  const coupons = {
    'LAAJO10': 0.10,
    'WELCOME15': 0.15
  };

  // Resolve relative server paths to absolute backend URLs
  const resolveImageUrls = useCallback((productsList) => {
    const baseUrl = import.meta.env.VITE_API_URL 
      ? import.meta.env.VITE_API_URL 
      : (import.meta.env.MODE === 'production' ? '' : 'http://localhost:5000');
    return productsList.map(p => ({
      ...p,
      images: p.images ? p.images.map(img => {
        if (img && img.startsWith('/uploads/')) {
          return `${baseUrl}${img}`;
        }
        return img;
      }) : []
    }));
  }, []);

  // Fetch Products on Mount
  const fetchProducts = useCallback(async () => {
    try {
      const res = await axios.get(`${API_URL}/products`);
      setProducts(resolveImageUrls(res.data));
    } catch (error) {
      console.error('Failed to fetch products:', error);
    }
  }, [resolveImageUrls]);

  // Fetch Admin-only Data (Orders, Inquiries)
  const fetchAdminData = useCallback(async () => {
    const token = localStorage.getItem('laajo_admin_token');
    if (!token) return;
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const [ordersRes, inquiriesRes] = await Promise.all([
        axios.get(`${API_URL}/orders`, config),
        axios.get(`${API_URL}/inquiries`, config)
      ]);
      setOrders(ordersRes.data);
      setInquiries(inquiriesRes.data);
    } catch (error) {
      console.error('Failed to fetch admin details:', error);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
    const token = localStorage.getItem('laajo_admin_token');
    if (token) {
      fetchAdminData();
    }
  }, [fetchProducts, fetchAdminData]);

  // Customer Data Fetching & Auth Actions
  const fetchCustomerOrders = useCallback(async () => {
    const token = localStorage.getItem('laajo_customer_token');
    if (!token) return;
    try {
      const res = await axios.get(`${API_URL}/customer/orders`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCustomerOrders(res.data);
    } catch (error) {
      console.error('Failed to fetch customer orders:', error);
    }
  }, [API_URL]);

  const customerLogout = useCallback(() => {
    setCustomerToken('');
    setCurrentCustomer(null);
    setCustomerOrders([]);
    localStorage.removeItem('laajo_customer_token');
    localStorage.removeItem('laajo_customer_profile');
  }, []);

  const fetchCustomerProfile = useCallback(async () => {
    const token = localStorage.getItem('laajo_customer_token');
    if (!token) return;
    try {
      const res = await axios.get(`${API_URL}/customer/profile`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCurrentCustomer(res.data);
      localStorage.setItem('laajo_customer_profile', JSON.stringify(res.data));
    } catch (error) {
      console.error('Failed to fetch customer profile:', error);
      if (error.response?.status === 401) {
        customerLogout();
      }
    }
  }, [API_URL, customerLogout]);

  const customerLogin = async (email, password) => {
    try {
      const res = await axios.post(`${API_URL}/customer/login`, { email, password });
      setCustomerToken(res.data.token);
      setCurrentCustomer(res.data.customer);
      localStorage.setItem('laajo_customer_token', res.data.token);
      localStorage.setItem('laajo_customer_profile', JSON.stringify(res.data.customer));
      
      const ordersRes = await axios.get(`${API_URL}/customer/orders`, {
        headers: { Authorization: `Bearer ${res.data.token}` }
      });
      setCustomerOrders(ordersRes.data);
      return res.data.customer;
    } catch (error) {
      console.error('Customer login failed:', error);
      throw error;
    }
  };

  const customerRegister = async (details) => {
    try {
      const res = await axios.post(`${API_URL}/customer/register`, details);
      setCustomerToken(res.data.token);
      setCurrentCustomer(res.data.customer);
      localStorage.setItem('laajo_customer_token', res.data.token);
      localStorage.setItem('laajo_customer_profile', JSON.stringify(res.data.customer));
      setCustomerOrders([]);
      return res.data.customer;
    } catch (error) {
      console.error('Customer registration failed:', error);
      throw error;
    }
  };

  const customerRegisterAfterCheckout = async (orderId, password) => {
    try {
      const res = await axios.post(`${API_URL}/customer/register-after-checkout`, { orderId, password });
      setCustomerToken(res.data.token);
      setCurrentCustomer(res.data.customer);
      localStorage.setItem('laajo_customer_token', res.data.token);
      localStorage.setItem('laajo_customer_profile', JSON.stringify(res.data.customer));
      
      const ordersRes = await axios.get(`${API_URL}/customer/orders`, {
        headers: { Authorization: `Bearer ${res.data.token}` }
      });
      setCustomerOrders(ordersRes.data);
      return res.data.customer;
    } catch (error) {
      console.error('Post-checkout registration failed:', error);
      throw error;
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('laajo_customer_token');
    if (token) {
      fetchCustomerProfile();
      fetchCustomerOrders();
    }
  }, [fetchCustomerProfile, fetchCustomerOrders]);

  // Persist Cart
  useEffect(() => {
    localStorage.setItem('laajo_cart_v4', JSON.stringify(cart));
  }, [cart]);

  // Alert builder for Low Stock on startup
  useEffect(() => {
    if (!products.length) return;
    const lowStockAlerts = products
      .filter(p => p.stock < 5)
      .map(p => ({
        id: `lowstock-${p.id}`,
        type: 'Low Stock',
        message: `Stock warning: ${p.name} is running low (${p.stock} left).`,
        date: new Date().toLocaleDateString(),
        seen: false
      }));

    setNotifications(prev => {
      const filtered = prev.filter(n => !n.id.startsWith('lowstock-'));
      return [...filtered, ...lowStockAlerts];
    });
  }, [products]);

  // Product CRUD
  const addProduct = async (prod) => {
    const token = localStorage.getItem('laajo_admin_token');
    try {
      let payload;
      let headers = { Authorization: `Bearer ${token}` };

      if (prod instanceof FormData) {
        payload = prod;
      } else {
        payload = {
          ...prod,
          price: Number(prod.price),
          originalPrice: Number(prod.originalPrice),
          stock: Number(prod.stock)
        };
      }

      const res = await axios.post(`${API_URL}/products`, payload, { headers });
      
      const resolved = resolveImageUrls([res.data])[0];
      setProducts(prev => [resolved, ...prev]);
      addNotification('Product Added', `New product "${res.data.name}" has been registered.`);
      return resolved;
    } catch (error) {
      console.error('Failed to create product:', error);
      throw error;
    }
  };

  const updateProduct = async (id, updatedFields) => {
    const token = localStorage.getItem('laajo_admin_token');
    try {
      let payload;
      let headers = { Authorization: `Bearer ${token}` };

      if (updatedFields instanceof FormData) {
        payload = updatedFields;
      } else {
        payload = updatedFields;
      }

      const res = await axios.put(`${API_URL}/products/${id}`, payload, { headers });

      const resolved = resolveImageUrls([res.data])[0];
      setProducts(prev => prev.map(p => p.id === id ? resolved : p));
      return resolved;
    } catch (error) {
      console.error('Failed to update product:', error);
      throw error;
    }
  };

  const deleteProduct = async (id) => {
    const token = localStorage.getItem('laajo_admin_token');
    try {
      await axios.delete(`${API_URL}/products/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProducts(prev => prev.filter(p => p.id !== id));
      addNotification('Product Deleted', `Product ID ${id} was removed.`);
    } catch (error) {
      console.error('Failed to delete product:', error);
      throw error;
    }
  };

  // Cart Handlers
  const addToCart = (product, qty = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.productId === product.id);
      if (existing) {
        return prev.map(item =>
          item.productId === product.id
            ? { ...item, quantity: Math.min(item.quantity + qty, product.stock) }
            : item
        );
      }
      return [...prev, { productId: product.id, name: product.name, price: product.price, image: product.images[0], quantity: qty, maxStock: product.stock }];
    });
  };

  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(item => item.productId !== productId));
  };

  const updateCartQuantity = (productId, qty) => {
    setCart(prev => prev.map(item => {
      if (item.productId === productId) {
        return { ...item, quantity: Math.max(1, Math.min(qty, item.maxStock)) };
      }
      return item;
    }));
  };

  const clearCart = () => {
    setCart([]);
  };

  // Orders Placement & Management
  const placeOrder = async (customerDetails, items, summaryDetails, paymentDetails) => {
    try {
      const payload = {
        customerId: currentCustomer ? (currentCustomer.id || currentCustomer._id) : null,
        customer: customerDetails,
        items: items.map(item => ({
          productId: item.productId,
          name: item.name,
          price: Number(item.price),
          quantity: Number(item.quantity)
        })),
        summary: summaryDetails,
        paymentMethod: paymentDetails.method,
        paymentGateway: paymentDetails.gateway || 'COD'
      };

      const res = await axios.post(`${API_URL}/orders`, payload);
      
      setProducts(prev => prev.map(p => {
        const cartItem = items.find(item => item.productId === p.id);
        if (cartItem) {
          return { ...p, stock: Math.max(0, p.stock - cartItem.quantity) };
        }
        return p;
      }));

      setOrders(prev => [res.data, ...prev]);
      addNotification('New Order', `Order ${res.data.id} received from ${customerDetails.name} for ₹${summaryDetails.total.toFixed(2)}.`);
      clearCart();
      
      // Update customer orders list if logged in
      if (currentCustomer) {
        fetchCustomerOrders();
      }
      
      return res.data.id;
    } catch (error) {
      console.error('Failed to place order:', error);
      throw error;
    }
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    const token = localStorage.getItem('laajo_admin_token');
    try {
      const res = await axios.put(`${API_URL}/orders/${orderId}/status`, { orderStatus: newStatus }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrders(prev => prev.map(order => order.id === orderId ? res.data : order));
      addNotification('Order Updated', `Order ${orderId} marked as ${newStatus}.`);
    } catch (error) {
      console.error('Failed to update order status:', error);
      throw error;
    }
  };

  // Wholesale Inquiries
  const submitInquiry = async (inquiryForm) => {
    try {
      const res = await axios.post(`${API_URL}/inquiries`, inquiryForm);
      setInquiries(prev => [res.data, ...prev]);
      addNotification('Wholesale Lead', `New bulk inquiry for ${inquiryForm.quantity} units from ${inquiryForm.companyName}.`);
      return res.data;
    } catch (error) {
      console.error('Failed to submit wholesale inquiry:', error);
      throw error;
    }
  };

  const updateInquiryStatus = async (id, newStatus) => {
    const token = localStorage.getItem('laajo_admin_token');
    try {
      const res = await axios.put(`${API_URL}/inquiries/${id}/status`, { status: newStatus }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setInquiries(prev => prev.map(inq => inq.id === id ? res.data : inq));
    } catch (error) {
      console.error('Failed to update inquiry status:', error);
      throw error;
    }
  };

  // Notification engine
  const addNotification = (type, message) => {
    const newNotif = {
      id: `notif-${Date.now()}-${Math.random()}`,
      type,
      message,
      date: new Date().toLocaleDateString(),
      seen: false
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const markNotificationSeen = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, seen: true } : n));
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  return (
    <StoreContext.Provider value={{
      products,
      orders,
      inquiries,
      blogs,
      notifications,
      cart,
      coupons,
      fetchAdminData,
      addProduct,
      updateProduct,
      deleteProduct,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      placeOrder,
      updateOrderStatus,
      submitInquiry,
      updateInquiryStatus,
      addNotification,
      markNotificationSeen,
      clearNotifications,
      // Customer Auth
      customerToken,
      currentCustomer,
      customerOrders,
      customerLogin,
      customerRegister,
      customerRegisterAfterCheckout,
      customerLogout,
      fetchCustomerOrders,
      fetchCustomerProfile,
      // Admin Auth
      isAdminAuthenticated,
      setIsAdminAuthenticated
    }}>
      {children}
    </StoreContext.Provider>
  );
};
