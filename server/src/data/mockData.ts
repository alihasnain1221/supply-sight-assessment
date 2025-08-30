import { Product, ProductStatus, TrendPoint } from '../types';

// Mock products data based on the assignment requirements
export const mockProducts: Product[] = [
  // Total products: 25 (should show pagination with 10 per page)
  {
    id: "P-1001",
    name: "12mm Hex Bolt",
    sku: "HEX-12-100",
    warehouse: "BLR-A",
    stock: 180,
    demand: 120,
    status: "HEALTHY",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-15T00:00:00Z"
  },
  {
    id: "P-1002",
    name: "Steel Washer",
    sku: "WSR-08-500",
    warehouse: "BLR-A",
    stock: 50,
    demand: 80,
    status: "CRITICAL",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-15T00:00:00Z"
  },
  {
    id: "P-1003",
    name: "M8 Nut",
    sku: "NUT-08-200",
    warehouse: "PNQ-C",
    stock: 80,
    demand: 80,
    status: "LOW",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-15T00:00:00Z"
  },
  {
    id: "P-1004",
    name: "Bearing 608ZZ",
    sku: "BRG-608-50",
    warehouse: "DEL-B",
    stock: 24,
    demand: 120,
    status: "CRITICAL",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-15T00:00:00Z"
  },
  {
    id: "P-1005",
    name: "Aluminum Plate 10mm",
    sku: "ALP-10-100",
    warehouse: "BLR-A",
    stock: 200,
    demand: 150,
    status: "HEALTHY",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-15T00:00:00Z"
  },
  {
    id: "P-1006",
    name: "Copper Wire 2.5mm",
    sku: "CPW-2.5-200",
    warehouse: "PNQ-C",
    stock: 120,
    demand: 100,
    status: "HEALTHY",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-15T00:00:00Z"
  },
  {
    id: "P-1007",
    name: "Rubber Gasket",
    sku: "RBG-05-300",
    warehouse: "DEL-B",
    stock: 60,
    demand: 60,
    status: "LOW",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-15T00:00:00Z"
  },
  {
    id: "P-1008",
    name: "Stainless Steel Screw",
    sku: "SSS-M4-150",
    warehouse: "BLR-A",
    stock: 90,
    demand: 200,
    status: "CRITICAL",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-15T00:00:00Z"
  },
  {
    id: "P-1009",
    name: "Plastic Housing",
    sku: "PLH-ABS-80",
    warehouse: "PNQ-C",
    stock: 150,
    demand: 120,
    status: "HEALTHY",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-15T00:00:00Z"
  },
  {
    id: "P-1010",
    name: "Ceramic Capacitor",
    sku: "CEC-100nF-100",
    warehouse: "DEL-B",
    stock: 75,
    demand: 75,
    status: "LOW",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-15T00:00:00Z"
  },
  {
    id: "P-1011",
    name: "LED Strip 5050",
    sku: "LED-5050-5M",
    warehouse: "BLR-A",
    stock: 300,
    demand: 250,
    status: "HEALTHY",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-15T00:00:00Z"
  },
  {
    id: "P-1012",
    name: "Arduino Nano",
    sku: "ARD-NANO-50",
    warehouse: "PNQ-C",
    stock: 45,
    demand: 80,
    status: "CRITICAL",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-15T00:00:00Z"
  },
  {
    id: "P-1013",
    name: "Raspberry Pi 4",
    sku: "RPI-4B-8GB",
    warehouse: "DEL-B",
    stock: 25,
    demand: 25,
    status: "LOW",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-15T00:00:00Z"
  },
  {
    id: "P-1014",
    name: "DC Motor 12V",
    sku: "DCM-12V-100RPM",
    warehouse: "BLR-A",
    stock: 180,
    demand: 150,
    status: "HEALTHY",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-15T00:00:00Z"
  },
  {
    id: "P-1015",
    name: "Servo Motor SG90",
    sku: "SVM-SG90-180D",
    warehouse: "PNQ-C",
    stock: 120,
    demand: 200,
    status: "CRITICAL",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-15T00:00:00Z"
  },
  {
    id: "P-1016",
    name: "Breadboard 830",
    sku: "BRD-830-100",
    warehouse: "DEL-B",
    stock: 200,
    demand: 180,
    status: "HEALTHY",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-15T00:00:00Z"
  },
  {
    id: "P-1017",
    name: "Jumper Wires",
    sku: "JMP-40M-200",
    warehouse: "BLR-A",
    stock: 500,
    demand: 400,
    status: "HEALTHY",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-15T00:00:00Z"
  },
  {
    id: "P-1018",
    name: "Resistor Kit",
    sku: "RES-KIT-1K-10K",
    warehouse: "PNQ-C",
    stock: 80,
    demand: 120,
    status: "CRITICAL",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-15T00:00:00Z"
  },
  {
    id: "P-1019",
    name: "Capacitor Kit",
    sku: "CAP-KIT-100nF-1uF",
    warehouse: "DEL-B",
    stock: 60,
    demand: 60,
    status: "LOW",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-15T00:00:00Z"
  },
  {
    id: "P-1020",
    name: "Transistor BC547",
    sku: "TRN-BC547-100",
    warehouse: "BLR-A",
    stock: 150,
    demand: 200,
    status: "CRITICAL",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-15T00:00:00Z"
  },
  {
    id: "P-1021",
    name: "Relay Module 5V",
    sku: "RLY-5V-10A-50",
    warehouse: "PNQ-C",
    stock: 90,
    demand: 90,
    status: "LOW",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-15T00:00:00Z"
  },
  {
    id: "P-1022",
    name: "LCD Display 16x2",
    sku: "LCD-16x2-BLUE-30",
    warehouse: "DEL-B",
    stock: 45,
    demand: 60,
    status: "CRITICAL",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-15T00:00:00Z"
  },
  {
    id: "P-1023",
    name: "Potentiometer 10K",
    sku: "POT-10K-LIN-100",
    warehouse: "BLR-A",
    stock: 200,
    demand: 180,
    status: "HEALTHY",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-15T00:00:00Z"
  },
  {
    id: "P-1024",
    name: "Push Button",
    sku: "BTN-6x6-12mm-200",
    warehouse: "PNQ-C",
    stock: 300,
    demand: 250,
    status: "HEALTHY",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-15T00:00:00Z"
  },
  {
    id: "P-1025",
    name: "Battery Holder AA",
    sku: "BAT-AA-4CELL-80",
    warehouse: "DEL-B",
    stock: 120,
    demand: 150,
    status: "CRITICAL",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-15T00:00:00Z"
  }
];



export const mockWarehouses: string[] = ["BLR-A", "PNQ-C", "DEL-B"];

// Generate trend data for the last 30 days
export const generateTrendData = (days: number = 30): TrendPoint[] => {
  const trends: TrendPoint[] = [];
  const baseDate = new Date('2024-01-01');
  
  for (let i = 0; i < days; i++) {
    const date = new Date(baseDate);
    date.setDate(date.getDate() + i);
    
    // Generate realistic trend data with some variation
    const baseStock = 1200 + Math.sin(i * 0.2) * 200;
    const baseDemand = 800 + Math.cos(i * 0.3) * 150;
    
    trends.push({
      date: date.toISOString().split('T')[0],
      stock: Math.round(baseStock + (Math.random() - 0.5) * 100),
      demand: Math.round(baseDemand + (Math.random() - 0.5) * 80)
    });
  }
  
  return trends;
};

// Calculate KPI data from products
export const calculateKPIs = (products: Product[]) => {
  const totalStock = products.reduce((sum, product) => sum + product.stock, 0);
  const totalDemand = products.reduce((sum, product) => sum + product.demand, 0);
  
  // Fill rate calculation: (sum(min(stock, demand)) / sum(demand)) * 100%
  const fillRate = totalDemand > 0 
    ? (products.reduce((sum, product) => sum + Math.min(product.stock, product.demand), 0) / totalDemand) * 100
    : 0;
  
  return {
    totalStock,
    totalDemand,
    fillRate: Math.round(fillRate * 100) / 100, // Round to 2 decimal places
    productCount: products.length
  };
};

// Calculate product status based on stock vs demand
export const calculateProductStatus = (stock: number, demand: number): ProductStatus => {
  if (stock > demand) return "HEALTHY";
  if (stock === demand) return "LOW";
  return "CRITICAL";
};

// Update product status for all products
export const updateProductStatuses = (products: Product[]): Product[] => {
  return products.map(product => ({
    ...product,
    status: calculateProductStatus(product.stock, product.demand)
  }));
};

// Filter products based on criteria
export const filterProducts = (
  products: Product[],
  filter?: {
    search?: string;
    warehouse?: string;
    status?: ProductStatus;
  }
) => {
  let filtered = [...products];
  
  if (filter?.search) {
    const searchLower = filter.search.toLowerCase();
    filtered = filtered.filter(product =>
      product.name.toLowerCase().includes(searchLower) ||
      product.sku.toLowerCase().includes(searchLower) ||
      product.id.toLowerCase().includes(searchLower)
    );
  }
  
  if (filter?.warehouse) {
    filtered = filtered.filter(product => product.warehouse === filter.warehouse);
  }
  
  if (filter?.status) {
    filtered = filtered.filter(product => product.status === filter.status);
  }
  
  return filtered;
};

// Paginate products
export const paginateProducts = (
  products: Product[],
  page: number = 1,
  limit: number = 10
) => {
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  
  return {
    products: products.slice(startIndex, endIndex),
    totalCount: products.length,
    hasNextPage: endIndex < products.length,
    hasPreviousPage: page > 1
  };
};
