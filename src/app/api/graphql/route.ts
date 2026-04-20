// fake users for the mock backend
const users = [
  { id: "1", email: "manager@slooze.com", password: "manager123", name: "Alex Manager", role: "MANAGER" },
  { id: "2", email: "keeper@slooze.com",  password: "keeper123",  name: "Sam Keeper",   role: "STORE_KEEPER" },
];

let products = [
  { id: "1", name: "Crude Oil",       category: "Energy",     quantity: 500,  price: 78.5,  unit: "barrel", status: "IN_STOCK",     description: "West Texas Intermediate crude oil", updatedAt: "2024-01-10" },
  { id: "2", name: "Natural Gas",     category: "Energy",     quantity: 120,  price: 2.8,   unit: "MMBtu",  status: "LOW_STOCK",    description: "Henry Hub natural gas",             updatedAt: "2024-01-11" },
  { id: "3", name: "Gold",            category: "Metals",     quantity: 50,   price: 2040,  unit: "oz",     status: "IN_STOCK",     description: "Spot gold bullion",                 updatedAt: "2024-01-12" },
  { id: "4", name: "Silver",          category: "Metals",     quantity: 300,  price: 23.5,  unit: "oz",     status: "IN_STOCK",     description: "Spot silver bullion",               updatedAt: "2024-01-13" },
  { id: "5", name: "Wheat",           category: "Agriculture",quantity: 0,    price: 5.9,   unit: "bushel", status: "OUT_OF_STOCK", description: "No. 2 soft red winter wheat",       updatedAt: "2024-01-14" },
  { id: "6", name: "Corn",            category: "Agriculture",quantity: 800,  price: 4.4,   unit: "bushel", status: "IN_STOCK",     description: "No. 2 yellow corn",                 updatedAt: "2024-01-15" },
  { id: "7", name: "Coffee",          category: "Soft",       quantity: 45,   price: 182,   unit: "lb",     status: "LOW_STOCK",    description: "Arabica coffee beans",              updatedAt: "2024-01-16" },
  { id: "8", name: "Cotton",          category: "Soft",       quantity: 620,  price: 82,    unit: "lb",     status: "IN_STOCK",     description: "Upland cotton",                     updatedAt: "2024-01-17" },
];

const dashboardStats = {
  totalProducts: 8,
  totalRevenue: 112893,
  userSubscribers: 93,
  userUnsubscribed: 12,
  allTraffic: 93,
  storeTraffic: 93,
  trendPercent: 20.5,
  monthlyEarnings: [
    { month: "Aug", total: 60000, store: 40000 },
    { month: "Sep", total: 75000, store: 55000 },
    { month: "Oct", total: 90000, store: 65000 },
    { month: "Nov", total: 70000, store: 50000 },
    { month: "Dec", total: 112893, store: 80000 },
  ],
  trafficData: [
    { day: "Jan", allTraffic: 40, yourStore: 24, userSubscriber: 10, userUnsubscribed: 5 },
    { day: "Feb", allTraffic: 55, yourStore: 35, userSubscriber: 15, userUnsubscribed: 8 },
    { day: "Mar", allTraffic: 48, yourStore: 30, userSubscriber: 12, userUnsubscribed: 6 },
    { day: "Apr", allTraffic: 70, yourStore: 50, userSubscriber: 20, userUnsubscribed: 10 },
    { day: "May", allTraffic: 65, yourStore: 45, userSubscriber: 18, userUnsubscribed: 9 },
    { day: "Jun", allTraffic: 80, yourStore: 60, userSubscriber: 25, userUnsubscribed: 12 },
    { day: "Jul", allTraffic: 93, yourStore: 75, userSubscriber: 30, userUnsubscribed: 15 },
  ],
  storePerformance: [
    { label: "All Traffic",       value: 93, max: 100 },
    { label: "Your Store",        value: 83, max: 100 },
    { label: "User Subscriber",   value: 95, max: 100 },
    { label: "User Unsubscribed", value: 70, max: 100 },
  ],
};

// tiny base64 JWT – not secure, just for demo
function makeToken(userId: string, role: string) {
  const header  = btoa(JSON.stringify({ alg: "none" }));
  const payload = btoa(JSON.stringify({ id: userId, role, iat: Date.now() }));
  return `${header}.${payload}.mock`;
}

type ProductInput = {
  name: string;
  category: string;
  quantity: number;
  price: number;
  unit: string;
  status: string;
  description?: string;
};

// resolve each GraphQL operation
function resolve(body: { query: string; variables?: Record<string, unknown> }) {
  const { query, variables = {} } = body;

  // ── login ────────────────────────────────────────────────────────────────────
  if (query.includes("login")) {
    const { email, password } = variables as { email: string; password: string };
    const found = users.find((u) => u.email === email && u.password === password);
    if (!found) return { errors: [{ message: "Invalid email or password" }] };
    return {
      data: {
        login: {
          token: makeToken(found.id, found.role),
          user: { id: found.id, email: found.email, name: found.name, role: found.role },
        },
      },
    };
  }

  // ── products list ─────────────────────────────────────────────────────────────
  if (query.includes("products") && !query.includes("addProduct") && !query.includes("updateProduct")) {
    if (query.includes("product(id")) {
      const { id } = variables as { id: string };
      const p = products.find((x) => x.id === id);
      return p ? { data: { product: p } } : { errors: [{ message: "Not found" }] };
    }
    return { data: { products } };
  }

  // ── add product ───────────────────────────────────────────────────────────────
  if (query.includes("addProduct")) {
    const { input } = variables as { input: ProductInput };
    const newProduct = { id: String(Date.now()), ...input, updatedAt: new Date().toISOString().split("T")[0] };
    products.push(newProduct as typeof products[0]);
    return { data: { addProduct: newProduct } };
  }

  // ── update product ────────────────────────────────────────────────────────────
  if (query.includes("updateProduct")) {
    const { id, input } = variables as { id: string; input: ProductInput };
    products = products.map((p) => (p.id === id ? { ...p, ...input, updatedAt: new Date().toISOString().split("T")[0] } : p));
    const updated = products.find((p) => p.id === id);
    return { data: { updateProduct: updated } };
  }

  // ── dashboard stats ───────────────────────────────────────────────────────────
  if (query.includes("dashboardStats")) {
    return { data: { dashboardStats } };
  }

  return { errors: [{ message: "Unknown operation" }] };
}

export async function POST(req: Request) {
  const body = await req.json();
  const result = resolve(body);
  return Response.json(result);
}
