export interface ProductData {
  product_id: string;
  name: string;
  batch_id: string;
  quality_score: number;
  expiry_date: string;
  emissions: number;
  video_url?: string;
  image_url?: string;
}

// Sample data for demonstration
const defaultProductData: ProductData[] = [
  {
    product_id: "P001",
    name: "Organic Apple Juice",
    batch_id: "BATCH01",
    quality_score: 87,
    expiry_date: "2025-08-12",
    emissions: 5.6,
    video_url: "https://www.youtube.com/embed/AbiTdP1AhaI",
    image_url: "/placeholder.svg"
  },
  {
    product_id: "P002",
    name: "Organic Orange Juice",
    batch_id: "BATCH01",
    quality_score: 92,
    expiry_date: "2025-08-20",
    emissions: 4.9,
    video_url: "https://www.youtube.com/embed/AbiTdP1AhaI",
    image_url: "/placeholder.svg"
  },
  {
    product_id: "P003",
    name: "Natural Spring Water",
    batch_id: "BATCH02",
    quality_score: 95,
    expiry_date: "2026-01-15",
    emissions: 2.1,
    video_url: "https://www.youtube.com/embed/AbiTdP1AhaI",
    image_url: "/placeholder.svg"
  },
  {
    product_id: "P004",
    name: "Organic Banana Smoothie",
    batch_id: "BATCH01",
    quality_score: 78,
    expiry_date: "2025-07-30",
    emissions: 6.2,
    video_url: "https://www.youtube.com/embed/AbiTdP1AhaI",
    image_url: "/placeholder.svg"
  },
  {
    product_id: "P005",
    name: "Green Tea Extract",
    batch_id: "BATCH03",
    quality_score: 88,
    expiry_date: "2025-12-01",
    emissions: 3.4,
    video_url: "https://www.youtube.com/embed/AbiTdP1AhaI",
    image_url: "/placeholder.svg"
  }
];

export class ProductDataManager {
  private static STORAGE_KEY = 'verivalue_products';

  static getAllProducts(): ProductData[] {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (error) {
      console.error('Error reading product data:', error);
    }
    
    // Initialize with default data if none exists
    this.saveProducts(defaultProductData);
    return defaultProductData;
  }

  static getProductById(productId: string): ProductData | null {
    const products = this.getAllProducts();
    return products.find(p => p.product_id === productId) || null;
  }

  static getProductsByBatch(batchId: string): ProductData[] {
    const products = this.getAllProducts();
    return products.filter(p => p.batch_id === batchId);
  }

  static saveProducts(products: ProductData[]): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(products));
    } catch (error) {
      console.error('Error saving product data:', error);
    }
  }

  static addProducts(newProducts: ProductData[]): void {
    const existingProducts = this.getAllProducts();
    const updatedProducts = [...existingProducts];
    
    newProducts.forEach(newProduct => {
      const existingIndex = updatedProducts.findIndex(p => p.product_id === newProduct.product_id);
      if (existingIndex >= 0) {
        updatedProducts[existingIndex] = newProduct;
      } else {
        updatedProducts.push(newProduct);
      }
    });
    
    this.saveProducts(updatedProducts);
  }

  static deleteProduct(productId: string): void {
    const products = this.getAllProducts();
    const filteredProducts = products.filter(p => p.product_id !== productId);
    this.saveProducts(filteredProducts);
  }

  static updateProduct(updatedProduct: ProductData): void {
    const products = this.getAllProducts();
    const productIndex = products.findIndex(p => p.product_id === updatedProduct.product_id);
    
    if (productIndex >= 0) {
      products[productIndex] = updatedProduct;
      this.saveProducts(products);
    }
  }
}