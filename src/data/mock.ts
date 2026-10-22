export type Customer = {
  id: string;
  name: string;
  phone: string;
  email: string;
  orders: number;
  totalSpent: number;
  status: "active" | "inactive";
};

export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  mrp: number;
  stock: number;
  sku: string;
  description?: string;
  image: string;
};

export type Order = {
  id: string;
  customer: string;
  date: string;
  amount: number;
  status: "paid" | "pending" | "refunded";
};

export const categories = [
  "Fruits & Vegetables",
  "Dairy & Eggs",
  "Bakery",
  "Beverages",
  "Snacks",
  "Household",
];

const emoji: Record<string, string> = {
  "Fruits & Vegetables": "🥬",
  "Dairy & Eggs": "🥛",
  Bakery: "🍞",
  Beverages: "🧃",
  Snacks: "🍪",
  Household: "🧴",
};

export const productImage = (category: string) => emoji[category] ?? "🛒";

export const customers: Customer[] = [
  {
    id: "CUS-1001",
    name: "Aarav Sharma",
    phone: "+91 98200 11223",
    email: "aarav.sharma@mail.com",
    orders: 42,
    totalSpent: 38420,
    status: "active",
  },
  {
    id: "CUS-1002",
    name: "Meera Iyer",
    phone: "+91 99870 43121",
    email: "meera.iyer@mail.com",
    orders: 18,
    totalSpent: 14290,
    status: "active",
  },
  {
    id: "CUS-1003",
    name: "Rohan Gupta",
    phone: "+91 90045 78210",
    email: "rohan.gupta@mail.com",
    orders: 7,
    totalSpent: 5320,
    status: "inactive",
  },
  {
    id: "CUS-1004",
    name: "Sara Khan",
    phone: "+91 88991 23456",
    email: "sara.khan@mail.com",
    orders: 63,
    totalSpent: 71850,
    status: "active",
  },
  {
    id: "CUS-1005",
    name: "Vikram Nair",
    phone: "+91 97654 33221",
    email: "vikram.nair@mail.com",
    orders: 25,
    totalSpent: 19640,
    status: "active",
  },
  {
    id: "CUS-1006",
    name: "Diya Patel",
    phone: "+91 93321 88776",
    email: "diya.patel@mail.com",
    orders: 3,
    totalSpent: 1890,
    status: "inactive",
  },
  {
    id: "CUS-1007",
    name: "Kabir Menon",
    phone: "+91 90210 45678",
    email: "kabir.menon@mail.com",
    orders: 31,
    totalSpent: 26710,
    status: "active",
  },
  {
    id: "CUS-1008",
    name: "Ananya Rao",
    phone: "+91 91234 09876",
    email: "ananya.rao@mail.com",
    orders: 12,
    totalSpent: 9430,
    status: "active",
  },
];

export const products: Product[] = [
  {
    id: "PRD-01",
    name: "Organic Baby Spinach",
    category: "Fruits & Vegetables",
    price: 65,
    mrp: 80,
    stock: 120,
    sku: "FV-SPN-250",
    image: "🥬",
    description: "Fresh hydroponic spinach, 250g pack.",
  },
  {
    id: "PRD-02",
    name: "Alphonso Mangoes (1kg)",
    category: "Fruits & Vegetables",
    price: 349,
    mrp: 420,
    stock: 24,
    sku: "FV-MNG-1KG",
    image: "🥭",
  },
  {
    id: "PRD-03",
    name: "Farm Fresh Milk 1L",
    category: "Dairy & Eggs",
    price: 62,
    mrp: 68,
    stock: 8,
    sku: "DE-MLK-1L",
    image: "🥛",
  },
  {
    id: "PRD-04",
    name: "Free Range Eggs (12)",
    category: "Dairy & Eggs",
    price: 129,
    mrp: 149,
    stock: 56,
    sku: "DE-EGG-12",
    image: "🥚",
  },
  {
    id: "PRD-05",
    name: "Artisan Sourdough Loaf",
    category: "Bakery",
    price: 180,
    mrp: 210,
    stock: 0,
    sku: "BK-SRD-500",
    image: "🍞",
  },
  {
    id: "PRD-06",
    name: "Butter Croissant (4)",
    category: "Bakery",
    price: 220,
    mrp: 260,
    stock: 34,
    sku: "BK-CRS-04",
    image: "🥐",
  },
  {
    id: "PRD-07",
    name: "Cold Pressed Orange Juice",
    category: "Beverages",
    price: 149,
    mrp: 175,
    stock: 72,
    sku: "BV-ORJ-750",
    image: "🧃",
  },
  {
    id: "PRD-08",
    name: "Arabica Coffee Beans 500g",
    category: "Beverages",
    price: 549,
    mrp: 649,
    stock: 15,
    sku: "BV-COF-500",
    image: "☕",
  },
  {
    id: "PRD-09",
    name: "Sea Salt Potato Chips",
    category: "Snacks",
    price: 45,
    mrp: 55,
    stock: 210,
    sku: "SN-CHP-100",
    image: "🍟",
  },
  {
    id: "PRD-10",
    name: "Dark Chocolate 70%",
    category: "Snacks",
    price: 199,
    mrp: 240,
    stock: 6,
    sku: "SN-CHC-100",
    image: "🍫",
  },
  {
    id: "PRD-11",
    name: "Lemon Floor Cleaner 1L",
    category: "Household",
    price: 165,
    mrp: 199,
    stock: 48,
    sku: "HH-FLC-1L",
    image: "🧴",
  },
  {
    id: "PRD-12",
    name: "Bamboo Kitchen Towels",
    category: "Household",
    price: 249,
    mrp: 299,
    stock: 19,
    sku: "HH-KTW-02",
    image: "🧻",
  },
];

export const orders: Order[] = [
  { id: "#INV-2841", customer: "Sara Khan", date: "Aug 04, 2026", amount: 2480, status: "paid" },
  {
    id: "#INV-2840",
    customer: "Aarav Sharma",
    date: "Aug 04, 2026",
    amount: 1120,
    status: "pending",
  },
  { id: "#INV-2839", customer: "Kabir Menon", date: "Aug 03, 2026", amount: 3890, status: "paid" },
  {
    id: "#INV-2838",
    customer: "Meera Iyer",
    date: "Aug 03, 2026",
    amount: 640,
    status: "refunded",
  },
  { id: "#INV-2837", customer: "Vikram Nair", date: "Aug 02, 2026", amount: 5210, status: "paid" },
  { id: "#INV-2836", customer: "Ananya Rao", date: "Aug 02, 2026", amount: 980, status: "paid" },
];

export const salesData = [
  { day: "Mon", sales: 18400, orders: 62 },
  { day: "Tue", sales: 22100, orders: 71 },
  { day: "Wed", sales: 19800, orders: 66 },
  { day: "Thu", sales: 27300, orders: 88 },
  { day: "Fri", sales: 31200, orders: 104 },
  { day: "Sat", sales: 41600, orders: 137 },
  { day: "Sun", sales: 35800, orders: 119 },
];

export const revenueByCategory = categories.map((c, i) => ({
  category: c.split(" ")[0],
  revenue: [98000, 74000, 52000, 61000, 43000, 38000][i],
}));
