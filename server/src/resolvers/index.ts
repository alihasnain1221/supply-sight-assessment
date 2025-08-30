import { 
  mockProducts, 
  mockWarehouses, 
  generateTrendData, 
  calculateKPIs, 
  filterProducts, 
  paginateProducts,
  updateProductStatuses,
  calculateProductStatus
} from '../data/mockData';
import { 
  Product, 
  DashboardData, 
  ProductConnection, 
  DateRange,
  ProductFilter,
  PaginationInput
} from '../types';

export const resolvers = {
  Query: {
    dashboard: (_: any, { range }: { range: DateRange }): DashboardData => {
      const { days } = range;
      
      // Generate trend data for the specified range
      const trends = generateTrendData(days);
      
      // Calculate KPIs from current products
      const kpis = calculateKPIs(mockProducts);
      
      return {
        kpis,
        products: mockProducts,
        trends,
        warehouses: mockWarehouses
      };
    },

    products: (_: any, { filter, pagination }: { 
      filter?: ProductFilter; 
      pagination?: PaginationInput 
    }): ProductConnection => {
      let filteredProducts = [...mockProducts];
      
      // Apply filters if provided
      if (filter) {
        filteredProducts = filterProducts(filteredProducts, filter);
      }
      
      // Apply pagination
      const page = pagination?.page || 1;
      const limit = pagination?.limit || 10;
      
      return paginateProducts(filteredProducts, page, limit);
    },

    warehouses: (): string[] => {
      return mockWarehouses;
    }
  },

  Mutation: {
    updateProductDemand: (_: any, { input }: { input: { productId: string; newDemand: number } }): Product => {
      const { productId, newDemand } = input;
      const productIndex = mockProducts.findIndex(p => p.id === productId);
      
      if (productIndex === -1) {
        throw new Error(`Product with ID ${productId} not found`);
      }
      
      if (newDemand < 0) {
        throw new Error('Demand cannot be negative');
      }
      
      // Update the product
      const updatedProduct: Product = {
        ...mockProducts[productIndex],
        demand: newDemand,
        status: calculateProductStatus(mockProducts[productIndex].stock, newDemand),
        updatedAt: new Date().toISOString()
      };
      
      mockProducts[productIndex] = updatedProduct;
      
      return updatedProduct;
    },

    transferStock: (_: any, { input }: { 
      input: { 
        productId: string; 
        fromWarehouse: string; 
        toWarehouse: string; 
        quantity: number 
      } 
    }): Product => {
      const { productId, fromWarehouse, toWarehouse, quantity } = input;
      
      if (quantity <= 0) {
        throw new Error('Transfer quantity must be positive');
      }
      
      // Find the product to transfer from
      const productIndex = mockProducts.findIndex(p => p.id === productId && p.warehouse === fromWarehouse);
      
      if (productIndex === -1) {
        throw new Error(`Product with ID ${productId} not found in warehouse ${fromWarehouse}`);
      }
      
      const product = mockProducts[productIndex];
      
      if (product.stock < quantity) {
        throw new Error(`Insufficient stock in ${product.name}. Available: ${product.stock}`);
      }
      
      // Check if destination warehouse exists
      if (!mockWarehouses.includes(toWarehouse)) {
        throw new Error(`Destination warehouse ${toWarehouse} does not exist`);
      }
      
      // For simplicity, we'll create a new product entry in the destination warehouse
      // In a real system, you might want to check if the product already exists there
      const transferredProduct: Product = {
        ...product,
        id: `${product.id}-${toWarehouse}`, // Create unique ID for destination
        warehouse: toWarehouse,
        stock: quantity,
        status: calculateProductStatus(quantity, product.demand),
        updatedAt: new Date().toISOString()
      };
      
      // Update the source product
      const updatedSourceProduct: Product = {
        ...product,
        stock: product.stock - quantity,
        status: calculateProductStatus(product.stock - quantity, product.demand),
        updatedAt: new Date().toISOString()
      };
      
      // Update the source product in mock data
      mockProducts[productIndex] = updatedSourceProduct;
      
      // Add the transferred product to mock data
      mockProducts.push(transferredProduct);
      
      // Return the updated source product (as per the schema)
      return updatedSourceProduct;
    }
  },

  Product: {
    // Resolver for Product.status field
    status: (parent: Product): string => {
      // Ensure status is always calculated correctly
      return calculateProductStatus(parent.stock, parent.demand);
    }
  }
};
